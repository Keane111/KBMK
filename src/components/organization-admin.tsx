"use client";

import React, { useEffect, useState } from "react";
import { supabase } from "@/lib/SupabaseClient";
import Swal from "sweetalert2";
import Image from "next/image";

interface Member {
  id: number;
  name: string;
  role: string;
  side: string;
  image_url: string;
  order_level: number;
  created_at: string;
}

export default function OrganizationAdmin() {
  const [members, setMembers] = useState<Member[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [editingMember, setEditingMember] = useState<Member | null>(null);

  // Form state
  const [newMember, setNewMember] = useState({
    name: "",
    role: "",
    side: "center",
    imageFile: null as File | null,
    order_level: 0,
  });

  // Ambil data anggota
  const fetchMembers = async () => {
    const { data, error } = await supabase
      .from("organization_structure")
      .select("*")
      .order("order_level", { ascending: true });

    if (error) {
      Swal.fire("Error", "Gagal mengambil data!", "error");
      console.error(error);
    } else setMembers(data || []);
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  // Upload foto ke Supabase Storage
  const uploadPhoto = async (file: File) => {
    const fileExt = file.name.split(".").pop();
    const fileName = `${Date.now()}.${fileExt}`;
    const filePath = `${fileName}`;

    const { error } = await supabase.storage
      .from("organization-photos")
      .upload(filePath, file);

    if (error) {
      console.error(error);
      Swal.fire("Gagal Upload", "Upload foto gagal!", "error");
      return null;
    }

    const { data: publicUrl } = supabase.storage
      .from("organization-photos")
      .getPublicUrl(filePath);

    return publicUrl.publicUrl;
  };

  // Tambah anggota
  const addMember = async () => {
    if (!newMember.name || !newMember.role || !newMember.imageFile) {
      Swal.fire("Peringatan", "Semua field wajib diisi!", "warning");
      return;
    }

    setIsLoading(true);
    const imageUrl = await uploadPhoto(newMember.imageFile);
    if (!imageUrl) {
      setIsLoading(false);
      return;
    }

    const { error } = await supabase.from("organization_structure").insert([
      {
        name: newMember.name,
        role: newMember.role,
        side: newMember.side,
        image_url: imageUrl,
        order_level: newMember.order_level,
      },
    ]);

    setIsLoading(false);
    if (error) {
      Swal.fire("Error", "Gagal menambah anggota!", "error");
      console.error(error);
    } else {
      Swal.fire("Berhasil", "Anggota berhasil ditambahkan!", "success");
      setNewMember({ name: "", role: "", side: "center", imageFile: null, order_level: 0 });
      fetchMembers();
    }
  };

  // Hapus anggota
  const deleteMember = async (id: number) => {
    const confirm = await Swal.fire({
      title: "Hapus anggota?",
      text: "Data akan dihapus permanen.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Hapus",
      cancelButtonText: "Batal",
    });
    if (!confirm.isConfirmed) return;

    const { error } = await supabase.from("organization_structure").delete().eq("id", id);
    if (error) Swal.fire("Error", "Gagal menghapus anggota!", "error");
    else {
      Swal.fire("Berhasil", "Data dihapus!", "success");
      fetchMembers();
    }
  };

  // Update anggota
  const updateMember = async () => {
    if (!editingMember) return;

    setIsLoading(true);
    let imageUrl = editingMember.image_url;

    // Jika user upload foto baru
    if ((editingMember as any).newImageFile) {
      const uploadedUrl = await uploadPhoto((editingMember as any).newImageFile);
      if (uploadedUrl) imageUrl = uploadedUrl;
    }

    const { error } = await supabase
      .from("organization_structure")
      .update({
        name: editingMember.name,
        role: editingMember.role,
        side: editingMember.side,
        order_level: editingMember.order_level,
        image_url: imageUrl,
      })
      .eq("id", editingMember.id);

    setIsLoading(false);
    if (error) {
      Swal.fire("Error", "Gagal mengupdate data!", "error");
      console.error(error);
    } else {
      Swal.fire("Berhasil", "Data berhasil diupdate!", "success");
      setEditingMember(null);
      fetchMembers();
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Manajemen Struktur Organisasi</h1>

      {/* Form tambah anggota */}
      <div className="grid grid-cols-2 gap-4 mb-6 bg-gray-50 p-4 rounded-lg shadow">
        <input
          type="text"
          placeholder="Nama"
          className="p-2 border rounded"
          value={newMember.name}
          onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
        />
        <input
          type="text"
          placeholder="Role / Jabatan"
          className="p-2 border rounded"
          value={newMember.role}
          onChange={(e) => setNewMember({ ...newMember, role: e.target.value })}
        />
        <select
          className="p-2 border rounded"
          value={newMember.side}
          onChange={(e) => setNewMember({ ...newMember, side: e.target.value })}
        >
          <option value="left">Left</option>
          <option value="center">Center</option>
          <option value="right">Right</option>
        </select>
        <input
          type="file"
          accept="image/*"
          className="p-2 border rounded"
          onChange={(e) =>
            setNewMember({
              ...newMember,
              imageFile: e.target.files ? e.target.files[0] : null,
            })
          }
        />
        <input
          type="number"
          placeholder="Order Level (0 = tertinggi)"
          className="p-2 border rounded"
          value={newMember.order_level}
          onChange={(e) =>
            setNewMember({ ...newMember, order_level: parseInt(e.target.value) })
          }
        />
        <button
          onClick={addMember}
          disabled={isLoading}
          className="col-span-2 bg-blue-600 text-white p-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
        >
          {isLoading ? "Menyimpan..." : "Tambah Anggota"}
        </button>
      </div>

      {/* Tabel anggota */}
      <table className="w-full border-collapse border rounded-lg overflow-hidden shadow">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="p-3 text-left">Foto</th>
            <th className="p-3 text-left">Nama</th>
            <th className="p-3 text-left">Role</th>
            <th className="p-3 text-left">Side</th>
            <th className="p-3 text-left">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {members.map((m) => (
            <tr key={m.id} className="border-b hover:bg-gray-50">
              <td className="p-3">
                <Image
                  src={m.image_url}
                  alt={m.name}
                  width={50}
                  height={50}
                  className="rounded-full object-cover w-[3cm] h-[3cm]"
                />
              </td>
              <td className="p-3">{m.name}</td>
              <td className="p-3">{m.role}</td>
              <td className="p-3 capitalize">{m.side}</td>
              <td className="p-3 flex gap-2">
                <button
                  onClick={() => setEditingMember(m)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                >
                  Update
                </button>
                <button
                  onClick={() => deleteMember(m.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal edit */}
      {editingMember && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-[400px] shadow-lg">
            <h2 className="text-xl font-bold mb-4">Edit Anggota</h2>

            <input
              type="text"
              className="w-full p-2 mb-2 border rounded"
              value={editingMember.name}
              onChange={(e) =>
                setEditingMember({ ...editingMember, name: e.target.value })
              }
            />
            <input
              type="text"
              className="w-full p-2 mb-2 border rounded"
              value={editingMember.role}
              onChange={(e) =>
                setEditingMember({ ...editingMember, role: e.target.value })
              }
            />
            <select
              className="w-full p-2 mb-2 border rounded"
              value={editingMember.side}
              onChange={(e) =>
                setEditingMember({ ...editingMember, side: e.target.value })
              }
            >
              <option value="left">Left</option>
              <option value="center">Center</option>
              <option value="right">Right</option>
            </select>
            <input
              type="number"
              className="w-full p-2 mb-2 border rounded"
              value={editingMember.order_level}
              onChange={(e) =>
                setEditingMember({
                  ...editingMember,
                  order_level: parseInt(e.target.value),
                })
              }
            />
            <input
              type="file"
              accept="image/*"
              className="w-full p-2 mb-2 border rounded"
              onChange={(e) =>
                setEditingMember({
                  ...editingMember,
                  newImageFile: e.target.files ? e.target.files[0] : null,
                } as any)
              }
            />

            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => setEditingMember(null)}
                className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500"
              >
                Batal
              </button>
              <button
                onClick={updateMember}
                className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

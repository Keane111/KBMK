"use client"

import { Phone, Mail, MapPin, Clock, Linkedin, Instagram } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contact" className="bg-gray-100 py-16 scroll-mt-24">
      <div className="container mx-auto px-6 lg:px-12">
        <h2 className="text-5xl font-bold text-center text-kbmk-red mb-12">
          Contact Us
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Kiri: Info Kontak */}
          <div className="bg-white rounded-lg shadow-md p-8 grid grid-cols-2 gap-6">
            
            <div className="text-center">
              <Phone className="w-8 h-8 mx-auto text-kbmk-red mb-2" />
              <h3 className="font-bold text-lg">Phone Number</h3>
              <p className="text-gray-600">+62 812-3456-7890</p>
            </div>

            <div className="text-center">
              <Mail className="w-8 h-8 mx-auto text-kbmk-red mb-2" />
              <h3 className="font-bold text-lg">Email</h3>
              <p className="text-gray-600">datakbmkbinus@gmail.com</p>
            </div>

            <div className="text-center">
              <MapPin className="w-8 h-8 mx-auto text-kbmk-red mb-2" />
              <h3 className="font-bold text-lg">Location</h3>
              <p className="text-gray-600">
                Binus University, Jakarta <br />
                Indonesia
              </p>
            </div>

            <div className="text-center">
              <Clock className="w-8 h-8 mx-auto text-kbmk-red mb-2" />
              <h3 className="font-bold text-lg">Working Hours</h3>
              <p className="text-gray-600">Mon - Sat</p>
              <p className="text-gray-600">09:00 - 18:00</p>
            </div>

            <div className="text-center">
              <Linkedin className="w-8 h-8 mx-auto text-kbmk-red mb-2" />
              <h3 className="font-bold text-lg">LinkedIn</h3>
              <p className="text-gray-600">
                Keluarga Besar Mahasiswa Khonghucu (BINUS)
              </p>
            </div>

            <div className="text-center">
              <Instagram className="w-8 h-8 mx-auto text-kbmk-red mb-2" />
              <h3 className="font-bold text-lg">Instagram</h3>
              <p className="text-gray-600">@kbmk_binus</p>
            </div>

          </div>

          {/* Kanan: Form Kontak */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="First Name"
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-kbmk-red"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-kbmk-red"
                />
              </div>
              <input
                type="text"
                placeholder="Mobile Phone"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-kbmk-red"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-kbmk-red"
              />
              <textarea
                rows={4}
                placeholder="Message"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-kbmk-red"
              ></textarea>

              <button
                type="submit"
                className="bg-kbmk-red text-white px-6 py-2 rounded-lg hover:bg-red-700 transition"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

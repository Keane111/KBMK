"use client";
import dynamic from "next/dynamic";
import "react-quill/dist/quill.snow.css";

const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

interface ReactQuillWrapperProps {
  value: string;
  onChange: (val: string) => void;
  modules?: any;
}

export default function ReactQuillWrapper({
  value,
  onChange,
  modules,
}: ReactQuillWrapperProps) {
  if (typeof window === "undefined") return null; // pastikan hanya jalan di client
  const Editor = ReactQuill as any;
  return <Editor theme="snow" value={value} onChange={onChange} modules={modules} />;
}

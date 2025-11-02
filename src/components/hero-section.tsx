"use client"

import Image from "next/image"
import { useState, useEffect } from "react"

const aboutImages = [
  { src: "/images/LDK-A.jpg", alt: "Foto About Us 1" },
  { src: "/images/LDK-CP.jpg", alt: "Foto About Us 2" },
  { src: "/images/Benchmarking.jpg", alt: "Foto About Us 3" },
  { src: "/images/Anjangsana.jpg", alt: "Foto About Us 4" },
]

export function HeroSection() {
  const [current, setCurrent] = useState(0)
  const delay = 3000

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % aboutImages.length)
    }, delay)
    return () => clearInterval(interval)
  }, [delay])

  const getPosition = (index: number) => {
    if (index === current) return "z-20 scale-100 translate-x-0 opacity-100"
    if (index === (current + 1) % aboutImages.length)
      return "z-10 scale-75 translate-x-1/3 opacity-60"
    if (index === (current - 1 + aboutImages.length) % aboutImages.length)
      return "z-10 scale-75 -translate-x-1/3 opacity-60"
    return "opacity-0 scale-50"
  }

  return (
    <section id="home" className="bg-kbmk-red py-12 scroll-mt-24">
      <div className="container mx-auto px-4 text-center">
        {/* Carousel */}

        <h2 className="text-5xl font-bold text-white mb-8">
          Keluarga Besar Mahasiswa Khonghucu
          <br />(KBMK)
        </h2>

        <div className="relative w-full max-w-5xl mx-auto h-[400px] flex items-center justify-center overflow-hidden">
          {aboutImages.map((img, idx) => (
            <div
              key={idx}
              className={`absolute transition-all duration-700 ease-in-out ${getPosition(idx)}`}
            >
              <div className="relative w-[800px] h-[400px]">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover rounded-lg shadow-xl"
                  priority={idx === current}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Bulatan indikator terpisah di bawah gambar */}
        <div className="flex justify-center mt-10 mb-3 gap-2">
          {aboutImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`w-3 h-3 rounded-full transition-colors ${
                idx === current ? "bg-white" : "bg-gray-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

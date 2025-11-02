"use client"

import { Eye, Target } from "lucide-react"
import Image from "next/image";

export function VisionMission() {
  return (
    <div id="vision-mission" className="bg-white py-16 scroll-mt-24">
      <div className="container mx-auto px-6 lg:px-12 space-y-16 text-center">

        {/* Organization Structure */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-kbmk-red mb-8">
            Organization Structure
          </h2>

          <div className="flex justify-center">
            <Image
              src="/images/Structure.jpg" // path gambar
              alt="Organization Structure"
              width={300}
              height={200}
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>

        {/* Vision */}
        <section className="space-y-4">
          <div className="flex justify-center">
            <div className="w-16 h-16 flex items-center justify-center rounded-full border-2 border-kbmk-red text-kbmk-red">
              <Eye size={32} />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-kbmk-red">Vision</h3>
          <p className="text-black max-w-2xl mx-auto text-base md:text-lg text-justify">
            Membangun pribadi Khonghucu yang unggul di dunia universitas maupun di luar dunia universitas.
          </p>
        </section>

        {/* Mission */}
        <section className="space-y-4">
          <div className="flex justify-center">
            <div className="w-16 h-16 flex items-center justify-center rounded-full border-2 border-kbmk-red text-kbmk-red">
              <Target size={32} />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-kbmk-red">Mission</h3>
          <ul className="text-black max-w-3xl mx-auto text-base md:text-lg text-justify space-y-3 list-decimal list-inside pl-6">
            <li>Mewujudkan organisasi yang mana setiap anggota dapat saling menjaga ikatan persaudaraan antar umat Khonghucu di KBMK.</li>
            <li>Mewujudkan kualitas hidup mahasiswa KBMK BINUS University yang berprestasi, berkarakter dan memperkuat nilai-nilai kebudayaan yang luhur.</li>
            <li>Mewujudkan pengembangan mutu dan intelektual mahasiswa dalam ilmu pengetahuan internasional berlandaskan semangat ajaran Khonghucu.</li>
            <li>Mewujudkan KBMK BINUS University sebagai organisasi kerohanian berdedikasi dan peduli terhadap lingkungan sosial dalam memperkuat hubungan kemanusiaan.</li>
          </ul>
        </section>

        {/* Garis pemisah */}
        <div className="pt-10 border-t border-gray-200"></div>

      </div>
    </div>
  )
}

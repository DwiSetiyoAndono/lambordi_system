import Image from "next/image"

const companies = [
  {
    title: "Lambordistudio",
    description:
      "Portofolio sub-company dalam konstruksi interior dan arsitektur prestisius. Menggunakan AI untuk manajemen proyek guna memastikan presisi pembangunan yang akurat.",
    image: "https://lambordi.com/logo/logoalter.webp",
    color: "#0066FF",
    textColor: "white",
  },
  {
    title: "Lambordi Auto",
    description:
      "Portofolio sub-company dalam kurasi kendaraan luxury dan supercar. Operasionalnya didukung oleh integrasi AI untuk sistem finance dan valuasi harga yang transparan.",
    image: "https://lambordi.com/logo/logoalter.webp",
    color: "#A3E635",
    textColor: "black",
  },
  {
    title: "Rasio AI",
    description:
      "Pusat kendali data dan operasional. Kami menyediakan solusi AI untuk optimasi strategi digital dan efisiensi alur kerja internal guna mendukung seluruh ekosistem.",
    image: "https://coinfest.asia/_next/image?url=https%3A%2F%2Fwojgrioccmbywgtruwfl.supabase.co%2Fstorage%2Fv1%2Fobject%2Fpublic%2FMedia%2520Folders%2FCoinfest%2520Asia%25202026%2Fhomepage-speakers%2Fbuilder-card.png&w=640&q=75",
    color: "#FF6B35",
    textColor: "white",
  },
]

export default function About() {
  return (
    <section id="about" className="py-16 px-6 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground leading-tight text-balance mb-4">
            JELAJAHI EKOSISTEM LAMBORDI
          </h2>

          <p className="text-foreground/70 max-w-2xl mx-auto text-lg leading-relaxed">
            Layanan teknologi kami yang saling terhubung,
            dirancang untuk satu tujuan — pertumbuhan bisnis Anda.
          </p>
        </div>

        {/* Company Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {companies.map((company, index) => (
            <div
              key={index}
              className="rounded-3xl p-4 pb-8 transition-transform hover:scale-[1.02] duration-300"
              style={{ backgroundColor: company.color }}
            >
              {/* Image with colored border */}
              <div 
                className="rounded-2xl overflow-hidden mb-6 border-4"
                style={{ borderColor: company.color, boxShadow: `inset 0 0 0 4px ${company.color}` }}
              >
                <div className="bg-white/20 rounded-xl overflow-hidden">
                  <Image
                    src={company.image}
                    alt={company.title}
                    width={400}
                    height={300}
                    className="w-full h-56 object-cover"
                  />
                </div>
              </div>

              {/* Title */}
              <h3 
                className="text-2xl md:text-3xl font-bold mb-4 px-2"
                style={{ color: company.textColor }}
              >
                {company.title}
              </h3>

              {/* Description */}
              <p 
                className="text-sm leading-relaxed px-2"
                style={{ color: company.textColor, opacity: 0.9 }}
              >
                {company.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

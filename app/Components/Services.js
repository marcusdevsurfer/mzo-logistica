import ServiceCard from "./ServiceCard";

export default function Service() {

    const services = [
        { title: "Asesoramiento logístico", icon: "/svgs/asesoramiento-logistico.svg" },
        { title: "Asesoramiento aduanal", icon: "/svgs/asesoramiento-aduanal.svg" },
        { title: "Fletes terrestres", icon: "/svgs/fletes-terrestres.svg" },
        // { title: "Previo de origen", icon: "/svgs/previo-origen.svg" },
        { title: "Manejo de mercancía general y peligrosa", icon: "/svgs/manejo-mercancia.svg" },
        { title: "Renta de contenedores con pedimento", icon: "/svgs/renta-contenedores.svg" },
        { title: "Emplaye y Paletizado", icon: "/svgs/emplaye-paletizado.svg" }
    ]

    return (
        <section id="servicios" className="bg-gray-50 text-black px-4 py-12 sm:py-16 md:py-20 sm:px-8 lg:px-16">
            <div className="max-w-6xl mx-auto w-full">
                {/* Header */}
                <div className="mb-12 sm:mb-16">
                    <div className="mb-3">
                        <div className="w-8 h-1 bg-[#86BF59] rounded-full mb-3"></div>
                        <h3 className="text-xs sm:text-sm font-semibold text-gray-500 uppercase tracking-wide font-source-sans">Soluciones logísticas</h3>
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-roboto text-black font-source-sans">
                        Nuestros Servicios
                    </h2>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                    {services.map((service, index) => (
                        <ServiceCard key={index} service={service} />
                    ))}
                </div>
            </div>
        </section>
    )
}
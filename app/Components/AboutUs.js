import Image from "next/image";

export default function AboutUs() {
    return (
        <section id="sobre-nosotros" className="min-h-auto flex items-center bg-white px-4 py-12 sm:py-16 md:py-20 sm:px-8 lg:px-16 font-source-sans">
            <div className="max-w-6xl mx-auto w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 lg:gap-20 items-center">
                    {/* Imagen - Izquierda */}
                    <div className="flex justify-center items-center order-2 lg:order-1">
                        <div className="relative w-full max-w-sm md:max-w-md">
                            <Image
                                className="rounded-lg shadow-lg object-cover w-full h-auto"
                                src="/about-us.jpeg"
                                alt="Equipo de MZO Logística"
                                width={450}
                                height={450}
                            />
                        </div>
                    </div>

                    {/* Contenido - Derecha */}
                    <div className="flex flex-col justify-center order-1 lg:order-2">
                        <div className="mb-3 sm:mb-4">
                            <div className="w-8 h-1 bg-[#86BF59] rounded-full mb-3"></div>
                            <h2 className="text-xs sm:text-sm font-semibold text-gray-600  tracking-wide font-source-sans uppercase">Quiénes Somos</h2>
                        </div>

                        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-4 sm:mb-6 md:mb-8 font-source-sans leading-tight ">
                            Conócenos
                        </h1>

                        <div className="space-y-3 sm:space-y-4 md:space-y-6 text-gray-700 text-sm sm:text-base leading-relaxed">
                            <p className="font-source-sans">
                                Más que una empresa somos un equipo de trabajo especializado y competitivo que te ayudará a crear y fortalecer vínculos en el área logística y de transporte. Te apoyamos en ampliar tu visión de proyectos comerciales, siempre con una perspectiva de logística inversa y ahorro de recursos.
                            </p>
                            <p className="font-source-sans">
                                Al estar ubicados en el Puerto de Manzanillo, el cual actualmente es el puerto más importante del país, nos permite seguir enriqueciéndonos en temas logísticos y formar alianzas consolidadas.
                            </p>
                            <p className="font-source-sans">
                                Ponemos a tu disposición una variedad de servicios que son vitales para trasladar tus bienes de manera segura y óptima.
                            </p>
                        </div>

                        {/* Botón */}
                        <div className="mt-6 sm:mt-8 md:mt-10">
                            <button className="w-full sm:w-auto px-4 sm:px-6 py-2 sm:py-3 bg-black hover:bg-[#86BF59] text-white hover:text-black font-semibold rounded-md transition-colors duration-300 text-sm sm:text-base">
                                Conoce nuestros servicios
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
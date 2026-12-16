import Image from "next/image";

export default function AboutUsValues() {
    return (
        <section id="sobre-nosotros" className="bg-white px-4 py-16 font-source-sans text-black sm:px-8 sm:py-20 lg:px-16 lg:py-24">
            <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-20">
                <div className="flex flex-col">
                    <div className="mb-4">
                        <div className="mb-3 h-1 w-8 rounded-full bg-[#86BF59]" />
                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-600 sm:text-sm">Quiénes Somos</p>
                    </div>

                    <h2 className="mb-6 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                        Conócenos
                    </h2>

                    <div className="space-y-4 text-sm leading-7 text-gray-700 sm:text-base">
                        <p>
                            Más que una empresa somos un equipo de trabajo especializado y competitivo que te ayudará a crear y fortalecer vínculos en el área logística y de transporte. Te apoyamos en ampliar tu visión de proyectos comerciales, siempre con una perspectiva de logística inversa y ahorro de recursos.
                        </p>
                        <p>
                            Al estar ubicados en el Puerto de Manzanillo, el cual actualmente es el puerto más importante del país, nos permite seguir enriqueciéndonos en temas logísticos y formar alianzas consolidadas.
                        </p>
                        <p>
                            Ponemos a tu disposición una variedad de servicios que son vitales para trasladar tus bienes de manera segura y óptima.
                        </p>
                    </div>

                    <div className="mt-8">
                        <button className="w-full rounded-md bg-black px-4 py-2 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#86BF59] hover:text-black sm:w-auto sm:px-6 sm:py-3 sm:text-base">
                            Conoce nuestros servicios
                        </button>
                    </div>
                </div>

                <div id="values">
                    <div className="mb-8">
                        <div className="mb-3 h-1 w-8 rounded-full bg-[#86BF59]" />
                        <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-gray-600 sm:text-sm">Lo que nos guía</p>
                        <h3 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                            Nuestros valores
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-1">
                        <div className="rounded-lg bg-gray-50 p-6 sm:p-8">
                            <div className="mb-5 flex items-center gap-4">
                                <Image
                                    src="/svgs/eye-new.svg"
                                    alt=""
                                    width={56}
                                    height={56}
                                    className="h-10 w-10 shrink-0"
                                />
                                <h4 className="text-2xl font-bold">Visión</h4>
                            </div>
                            <p className="max-w-prose text-sm leading-7 text-gray-700 sm:text-base">
                                Nuestra visión es crear una estrategia logística mediante enlaces directos para evitar demoras en el proceso o impactos negativos en las tarifas del producto final.
                            </p>
                        </div>

                        <div className="rounded-lg bg-gray-50 p-6 sm:p-8">
                            <div className="mb-5 flex items-center gap-4">
                                <Image
                                    src="/svgs/target.svg"
                                    alt=""
                                    width={56}
                                    height={56}
                                    className="h-10 w-10 shrink-0"
                                />
                                <h4 className="text-2xl font-bold">Misión</h4>
                            </div>
                            <p className="max-w-prose text-sm leading-7 text-gray-700 sm:text-base">
                                Darle a nuestros clientes la solución logística más eficiente acorde a las necesidades de cada proyecto, es por eso que trabajamos todo el tiempo en forma interdisciplinaria, buscando siempre un ganar-ganar.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

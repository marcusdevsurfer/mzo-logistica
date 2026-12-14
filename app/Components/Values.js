import Image from "next/image";

export default function Values() {
    return (
        <section id="values" className="min-h-auto flex items-center bg-white text-black px-4 py-12 sm:py-16 lg:py-20 sm:px-8 lg:px-16 font-source-sans">
            <div className="grid grid-cols-1 gap-6 sm:gap-8 md:gap-12 lg:gap-20">
                <div className=" items-center md:items-center gap-12">
                    <div className="mb-12 sm:mb-16">
                        <div className="mb-3">
                            <div className="w-8 h-1 bg-[#86BF59] rounded-full mb-3"></div>
                            <h2 className="text-xs sm:text-sm font-semibold text-gray-600  tracking-wide font-source-sans uppercase">Quiénes Somos</h2>
                        </div>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-roboto text-black font-source-sans">
                            Nuestros valores
                        </h2>
                    </div>
                    <div className="flex flex-col md:flex-row gap-12">
                        <div className="w-full md:w-auto text-center">
                            <h3 className="font-display text-xl sm:text-2xl font-bold mb-2">Visión</h3>
                            <Image
                                src="/svgs/eye-new.svg"
                                alt="Eye"
                                width={80}
                                height={80}
                                className="mx-auto mb-4"
                            />
                            <p className="text-sm sm:text-base leading-relaxed">
                                Nuestra visión es crear una estrategia logística mediante enlaces directos para evitar demoras en el proceso o impactos negativos en las tarifas del producto final.
                            </p>
                        </div>
                        <div className="w-full md:w-auto text-center">
                            <h3 className="font-display text-xl sm:text-2xl font-bold mb-2">Misión</h3>
                            <Image
                                src="/svgs/target.svg"
                                alt="Target"
                                width={80}
                                height={80}
                                className="mx-auto mb-4"
                            />
                            <p className="text-sm sm:text-base leading-relaxed">
                                Darle a nuestros clientes la solución logística más eficiente acorde a las necesidades de cada proyecto, es por eso que trabajamos todo el tiempo en forma interdisciplinaria, buscando siempre un ganar-ganar.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
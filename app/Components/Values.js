import Image from "next/image";

export default function Values() {
    return (
        <section id="values" className="bg-white px-4 py-12 font-source-sans text-black sm:px-8 sm:py-16 lg:px-16 lg:py-24">
            <div className="mx-auto w-full max-w-6xl">
                <div className="mb-8 sm:mb-12">
                    <div className="mb-3 h-1 w-8 rounded-full bg-[#86BF59]" />
                    <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-600 sm:text-sm">
                        Quiénes somos
                    </p>
                    <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
                        Nuestros valores
                    </h2>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
                    <div className="flex h-full flex-col border-t-4 border-[#86BF59] bg-gray-50 p-6 sm:p-8 lg:p-10">
                        <div className="mb-8 flex sm:mb-10">
                            <Image
                                src="/svgs/eye-new.svg"
                                alt=""
                                width={56}
                                height={56}
                                className="h-12 w-12 sm:h-14 sm:w-14"
                            />

                        </div>
                        <h3 className="mb-4 text-2xl font-bold sm:text-3xl">Visión</h3>
                        <p className="max-w-prose text-base leading-relaxed text-gray-700 sm:text-lg">
                            Nuestra visión es crear una estrategia logística mediante enlaces directos para evitar demoras en el proceso o impactos negativos en las tarifas del producto final.
                        </p>
                    </div>

                    <div className="flex h-full flex-col border-t-4 border-[#86BF59] bg-gray-50 p-6 sm:p-8 lg:p-10">
                        <div className="mb-8 flex sm:mb-10">
                            <Image
                                src="/svgs/target.svg"
                                alt=""
                                width={56}
                                height={56}
                                className="h-12 w-12 sm:h-14 sm:w-14"
                            />
                        </div>
                        <h3 className="mb-4 text-2xl font-bold sm:text-3xl">Misión</h3>
                        <p className="max-w-prose text-base leading-relaxed text-gray-700 sm:text-lg">
                            Darle a nuestros clientes la solución logística más eficiente acorde a las necesidades de cada proyecto, es por eso que trabajamos todo el tiempo en forma interdisciplinaria, buscando siempre un ganar-ganar.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
import Image from "next/image";

export default function Values() {
    return (
        <section id="values" className="bg-black/80 text-white px-4 py-12 sm:py-16 lg:py-20 sm:px-8 lg:px-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 place-content-center">
                <div className="flex flex-col justify-center items-center">
                    <Image
                        src="zlo.webp"
                        alt="Logo"
                        width={400}
                        height={240}
                    />
                </div>

                <div className="flex flex-col justify-center items-start md:items-center">
                    <div className="mt-0 sm:mt-4 w-full md:w-auto">
                        <h3 className="font-display text-xl sm:text-2xl font-bold mb-2">Visión</h3>
                        <p className="text-sm sm:text-base leading-relaxed">
                            Nuestra visión es crear una estrategia logística mediante enlaces directos para evitar demoras en el proceso o impactos negativos en las tarifas del producto final.
                        </p>
                    </div>
                    <div className="mt-6 sm:mt-8 w-full md:w-auto">
                        <h3 className="font-display text-xl sm:text-2xl font-bold mb-2">Misión</h3>
                        <p className="text-sm sm:text-base leading-relaxed">
                            Darle a nuestros clientes la solución logística más eficiente acorde a las necesidades de cada proyecto, es por eso que trabajamos todo el tiempo en forma interdisciplinaria, buscando siempre un ganar-ganar.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
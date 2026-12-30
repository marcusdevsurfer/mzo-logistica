import Image from "next/image";

export default function FooterV2() {
    return (
        <footer className="bg-black text-white px-4 py-6 sm:px-8 lg:px-16 w-full">
            <div className="max-w-6xl mx-auto w-full">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-4 font-source-sans w-full">
                    <div className="col-span-1 sm:col-span-2 lg:col-span-2 text-start min-w-0">
                        <div className="mb-4 sm:mb-6">
                            <Image
                                src="/zlo.webp"
                                alt="Logo zlo"
                                width={140}
                                height={180}
                            />
                        </div>
                        <div className="flex flex-col items-start gap-3 overflow-hidden">
                            <div className="inline-flex gap-2 items-start">
                                <Image
                                    src="/svgs/pin.svg"
                                    alt="Social Icon"
                                    width={20}
                                    height={20}
                                    className="shrink-0 mt-0.5"
                                />
                                <p className="text-xs sm:text-sm wrap-break-word">Calle Conocida, Tapeixtles Manzanillo, Colima, México</p>
                            </div>

                            <div className="inline-flex gap-2 items-start">
                                <Image
                                    src="/svgs/email.svg"
                                    alt="Email Icon"
                                    width={20}
                                    height={20}
                                    className="shrink-0 mt-0.5"
                                />
                                <span className="text-xs sm:text-sm wrap-break-word">comercializacion@logisticaytransporte.com</span>
                            </div>
                        </div>
                    </div>
                    <div className="text-start min-w-0">
                        <div className="mb-4 sm:mb-6">
                            <h4 className="text-base sm:text-lg font-bold">Horarios</h4>
                        </div>
                        <div className="space-y-1">
                            <p className="text-xs sm:text-sm">Lunes a Viernes: 8:00am - 8:00pm</p>
                            <p className="text-xs sm:text-sm">Sábado 9:00am - 2:00pm</p>
                            <p className="text-xs sm:text-sm">Domingo: 10:00am - 3:00pm</p>
                        </div>
                    </div>

                    <div className="text-start sm:text-center min-w-0">
                        <div className="mb-4 sm:mb-6">
                            <h4 className="text-base sm:text-lg font-bold">Síguenos</h4>
                        </div>
                        <div className="inline-flex gap-6 sm:gap-8">
                            <a
                            href="https://www.instagram.com/logistica_transporte_zlo/"
                            target="_blank"
                            rel="noopener noreferrer"
                            >
                                <Image
                                    src="/svgs/insta.svg"
                                    alt="Instagram Icon"
                                    width={36}
                                    height={36}
                                />
                            </a>
                            <a
                            href="https://www.facebook.com/LOGISTICATRANSPORTEZLO/"
                            target="_blank"
                            rel="noopener noreferrer"
                            >
                                <Image
                                    src="/svgs/fb.svg"
                                    alt="Facebook Icon"
                                    width={36}
                                    height={36}
                                />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
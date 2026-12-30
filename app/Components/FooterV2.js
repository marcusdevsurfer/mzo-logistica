import Image from "next/image";

export default function FooterV2() {
    return (
        <footer className="bg-black text-white px-4 py-6 sm:px-8 lg:px-16 w-full">
            <div className="max-w-8xl mx-auto w-full">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-4 font-source-sans w-full">
                    {/* Logo and Contact Information */}
                    <div className="col-span-1 text-start flex flex-col">
                        <div className="mb-4 sm:mb-8">
                            <Image
                                src="/zlo.webp"
                                alt="Logo zlo"
                                width={200}
                                height={200}
                            />
                        </div>
                        <div className="flex flex-col items-start gap-3 overflow-hidden">
                            <div className="inline-flex gap-2 items-start justify-center">
                                <Image
                                    src="/svgs/pin.svg"
                                    alt="Social Icon"
                                    width={20}
                                    height={20}
                                    className="shrink-0"
                                />
                                <p className="text-xs sm:text-sm wrap-break-word">Calle Conocida, Tapeixtles Manzanillo, Colima, México</p>
                            </div>

                            <div className="inline-flex gap-2 items-start">
                                <Image
                                    src="/svgs/email.svg"
                                    alt="Email Icon"
                                    width={20}
                                    height={20}
                                    className="shrink-0"
                                />
                                <span className="text-xs sm:text-sm wrap-break-word">comercializacion@logisticaytransporte.com</span>
                            </div>
                        </div>
                    </div>
                    {/* Working Hours */}
                    <div className="min-w-0 flex flex-col justify-center items-center text-justify">
                        <div className="mb-4 sm:mb-8">
                            <h4 className="text-base sm:text-lg font-bold">Horarios</h4>
                        </div>
                        <div className="space-y-1 text-center">
                            <p className="text-xs sm:text-sm">Lunes a Viernes: 8:00am - 8:00pm</p>
                            <p className="text-xs sm:text-sm">Sábado 9:00am - 2:00pm</p>
                            <p className="text-xs sm:text-sm">Domingo: 10:00am - 3:00pm</p>
                        </div>
                    </div>
                    {/* Social Media Links */}
                    <div className=" flex flex-col items-center sm:items-end justify-center">
                        <div className="mb-4 sm:mb-8">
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
import Image from "next/image";

export default function Header() {
    return (
        <header className="fixed font-source-sans top-0 left-0 z-20 grid w-full grid-cols-1 items-center gap-3 sm:gap-4 bg-black px-4 py-4 sm:py-6 sm:grid-cols-[auto_1fr] sm:px-8 lg:px-16">
            <Image
                className="mx-auto h-auto w-32 sm:w-40 md:w-48 cursor-pointer sm:mx-0"
                loading="eager"
                src="/zlo.webp"
                alt="Logo zlo"
                width={200}
                height={80}
            />

            <nav aria-label="Navegación principal" className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:justify-end sm:gap-x-4 md:gap-x-6">
                <a href="#inicio" className="text-white hover:text-[#86BF59] text-xs sm:text-sm md:text-base font-bold transition-all duration-200">
                    Inicio
                </a>
                <a href="#sobre-nosotros" className="text-white hover:text-[#86BF59] text-xs sm:text-sm md:text-base font-bold transition-all duration-200 ">
                    Conócenos
                </a>
                <a href="#our-float" className="text-white hover:text-[#86BF59] text-xs sm:text-sm md:text-base font-bold transition-all duration-200 ">
                    Flotilla
                </a>
                <a href="#servicios" className="text-white hover:text-[#86BF59] text-xs sm:text-sm md:text-base font-bold  transition-all duration-200 ">
                    Servicios
                </a>
                <a href="#contact" className="text-white hover:text-[#86BF59] text-xs sm:text-sm md:text-base font-bold transition-all duration-200">
                    Contacto
                </a>
            </nav>
        </header>
    )
}
export default function Slogan() {
    return (
        <section className="relative isolate flex min-h-[40svh] items-center justify-center overflow-hidden bg-[url('/imgs/transport1.jpeg')] bg-cover bg-position-[center_58%] px-4 py-12 text-white sm:min-h-[42svh] sm:px-8 sm:py-16 md:min-h-[45svh] md:px-12 md:py-20 lg:px-16 font-source-sans">
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-black/35"
            />
            <div className="mx-auto w-full max-w-6xl text-center">
                <h1 className="mx-auto max-w-5xl text-balance text-3xl font-bold leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
                    Mundo ilimitado, oportunidades infinitas.
                </h1>
            </div>
        </section>
    )
}
export default function Contact() {
    return (
        <section id="contact" className="bg-white text-black py-12 sm:py-16 md:py-20 px-4 sm:px-8 lg:px-16 font-source-sans">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
                    <div>
                        <div className="w-8 h-1 bg-[#86BF59] rounded-full mb-3"></div>
                        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-8">Habla con nosotros</h1>
                        <p className="text-sm sm:text-base md:text-lg">Estamos aquí para ayudarte. Por favor, completa el formulario y nos pondremos en contacto contigo lo antes posible.</p>
                    </div>

                    <form className="space-y-3 sm:space-y-4">
                        <div>
                            <label htmlFor="name" className="block text-xs sm:text-sm font-medium">Nombre</label>
                            <input type="text" id="name" name="name" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-sm" />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-xs sm:text-sm font-medium">Correo electrónico</label>
                            <input type="email" id="email" name="email" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-sm" />
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-xs sm:text-sm font-medium">Mensaje</label>
                            <textarea id="message" name="message" rows="4" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-sm"></textarea>
                        </div>
                        <button type="submit" className="w-full sm:w-auto bg-black text-white px-4 sm:px-6 py-2 sm:py-3 rounded-md text-sm sm:text-base font-medium hover:bg-[#86BF59] hover:text-black transition-colors duration-300">Enviar</button>
                    </form>
                </div>
            </div>
        </section>
    )
}
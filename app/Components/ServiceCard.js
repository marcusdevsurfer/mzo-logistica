export default function ServiceCard({ service }) {
    const { title, icon } = service;
    return (
        <div className="p-4 sm:p-6 sm:rounded-xl bg-gray-50 hover:shadow-sm transition-shadow duration-200">
            {icon && (
                <div className="mb-3 sm:mb-4 flex justify-center">
                    <img
                        src={icon}
                        alt={title}
                        className="w-14 sm:w-20 h-14 sm:h-20 hover:scale-105 transition-transform duration-300"
                    />
                </div>
            )}
            <h3 className="text-base sm:text-xl text-black font-source-sans text-center font-semibold leading-snug">{title}</h3>
        </div>
    )
}
"use client";

import Image from "next/image";
import { useState } from "react";

export default function Float() {
    const units = [
        {
            id: 1,
            name: "Nissan Pick Up",
            modality: "Carga general",
            image: "/float/unit-5.png",
            model: "2024",
            capacity: "1,300.00 toneladas",
            dimensions: "2.20m largo x 1.14m ancho",    
            cargo: "Carga general",
            equipment: "Plataforma"
        },
        {
            id: 2,
            name: "ISUZU",
            modality: "Caja seca",
            image: "/float/unit-1.png",
            model: "2026",
            capacity: "De 1 a 4.5 toneladas",
            dimensions: "4.8m largo x 2.31m ancho x 2.50m alto",
            cargo: "IMO / Carga general",
            equipment: "Un seguro o candado cuello de botella"
        },
        {
            id: 3,
            name: "RABON",
            modality: "Plataforma",
            image: "/float/unit-2.png",
            model: "2023",
            capacity: "12 toneladas (Con tara o carga suelta)",
            dimensions: "6.40m largo x 2.46m ancho",
            cargo: "IMO / Carga general",
            equipment: "Plataforma, caja seca y porta contenedor de 20 DC"
        },
        {
            id: 4,
            name: "RABON",
            modality: "Plataforma",
            image: "/float/unit-3.png",
            model: "ISUZU 2026",
            capacity: "12 toneladas (con tara o carga suelta)",
            dimensions: "7.00m largo x 2.50m ancho",
            cargo: "IMO / Carga general",
            equipment: "Plataforma, caja seca y porta contenedor de 20 DC"
        }
    ];
    const [activeIndex, setActiveIndex] = useState(0);
    const unit = units[activeIndex];

    return (
        <section id="our-float" className="bg-white px-4 py-12 font-source-sans text-black sm:px-8 sm:py-16 md:py-20 lg:px-16">
            <div className="mx-auto w-full max-w-6xl">
                <div className="mb-10 text-center sm:mb-14">
                    <div className="mx-auto mb-3 h-1 w-8 rounded-full bg-[#86BF59]" />
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500 sm:text-sm">
                        Transporte para tu operación
                    </p>
                    <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
                        Nuestra flotilla
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-gray-600 sm:text-base">
                        Conoce las características de nuestras unidades y encuentra la opción adecuada para tu carga.
                    </p>
                </div>

                <div className="grid grid-cols-[2.5rem_minmax(0,1fr)_2.5rem] items-center gap-2 sm:grid-cols-[3rem_minmax(0,1fr)_3rem] sm:gap-5">
                    <button
                        type="button"
                        onClick={() => setActiveIndex((current) => (current - 1 + units.length) % units.length)}
                        aria-label="Ver unidad anterior"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 text-gray-700 transition hover:border-[#86BF59] hover:bg-[#86BF59] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b8d36] sm:h-12 sm:w-12"
                    >
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2">
                            <path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>

                    <article key={unit.id} aria-live="polite" className="min-w-0">
                        <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-10">
                            <div className="relative aspect-video">
                                <Image
                                    src={unit.image}
                                    alt={unit.name}
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-contain"
                                />
                            </div>

                            <div className="py-2 sm:py-5">
                                {/* <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#5b8d36]">
                                    Unidad {String(activeIndex + 1).padStart(2, "0")} de {String(units.length).padStart(2, "0")}
                                </p> */}
                                <h3 className="text-2xl font-bold sm:text-3xl">{unit.name}</h3>
                                <p className="mt-1 text-sm text-gray-500">{unit.model}</p>
                                <p className="mt-1 text-sm text-gray-500">{unit.modality}</p>

                                <dl className="mt-6 grid grid-cols-3 gap-x-4 gap-y-5 border-y border-gray-200 py-5">
                                    <div>
                                        <dt className="text-xs font-medium text-gray-500">Capacidad de carga</dt>
                                        <dd className="mt-1 text-sm font-semibold text-gray-900">{unit.capacity}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-xs font-medium text-gray-500">Dimensiones de carga</dt>
                                        <dd className="mt-1 text-sm font-semibold text-gray-900">{unit.dimensions}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-xs font-medium text-gray-500">Tipo de carga</dt>
                                        <dd className="mt-1 text-sm font-semibold text-gray-900">{unit.cargo}</dd>
                                    </div>
                                </dl>

                                <div className="pt-4">
                                    <p className="text-xs font-medium text-gray-500">Equipamiento y características</p>
                                    <p className="mt-1 text-sm leading-6 text-gray-700">{unit.equipment}</p>
                                </div>
                            </div>
                        </div>
                    </article>

                    <button
                        type="button"
                        onClick={() => setActiveIndex((current) => (current + 1) % units.length)}
                        aria-label="Ver siguiente unidad"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 text-gray-700 transition hover:border-[#86BF59] hover:bg-[#86BF59] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b8d36] sm:h-12 sm:w-12"
                    >
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2">
                            <path d="m9 18 6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>

                <p className="mt-6 text-center text-sm text-gray-500" aria-hidden="true">
                    {activeIndex + 1} / {units.length}
                </p>
            </div>
        </section>
    );
}
import Video from "./Video";


export default function Cover() {
    return (
        <section
            id="inicio"
            className="relative isolate grid min-h-svh w-full grid-rows-[auto_1fr] overflow-hidden bg-black"
        >
            <Video />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 bg-linear-to-b from-black/70 via-black/10 to-black/35"
            />
        </section>
    )
}
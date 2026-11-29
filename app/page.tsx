import Image from "next/image";

export default function Home() {
  return (
    <main>
      <section className="relative flex min-h-svh w-full flex-col overflow-hidden bg-crema">
        {/* Fondo de respaldo: se ve mientras carga el video */}
        <div className="absolute inset-0 opacity-40">
        <Image
          src="/hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_center] md:object-center"
        />

        {/* Video de fondo, encima de la imagen */}
        <video
          className="absolute inset-0 h-full w-full object-cover object-[72%_center] md:object-center"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
</div>
        {/* Logo */}
        <header className="relative z-10 px-6 pt-8 md:px-12 md:pt-10 lg:px-20">
          <a
            href="#"
            aria-label="Natural Craft, hecho a mano"
            className="block"
          >
            {/*
              El PNG es un lienzo de 1080x1080 con márgenes vacíos.
              Este contenedor recorta solo la zona con contenido
              (x: 88-1016, y: 408-629) para que el logo se vea del
              tamaño correcto.
            */}
            <span className="relative block aspect-[928/221] w-44 overflow-hidden md:w-60">
              <Image
                src="/logo.png"
                alt="Natural Craft, hecho a mano"
                width={1080}
                height={1080}
                priority
                className="absolute max-w-none"
                style={{
                  width: "116.38%",
                  height: "488.69%",
                  left: "-9.48%",
                  top: "-184.62%",
                }}
              />
            </span>
          </a>
        </header>

        {/* Contenido */}
        <div className="relative z-10 flex flex-1 items-end px-6 pb-12 pt-10 md:items-center md:px-12 md:pb-16 lg:px-20">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-wider text-tinta md:text-sm">
              Joyería hecha a mano con amor.
            </p>

            <h1 className="mt-3 font-serif text-5xl uppercase leading-[1.05] tracking-wide text-tinta sm:text-6xl lg:text-7xl">
              Elegancia que inspiran tus días.
            </h1>

            <p className="mt-5 max-w-md text-base leading-relaxed text-tinta md:text-lg">
              Descubre nuestra colección exclusiva de joyería artesanal,
              diseñada para resaltar tu belleza natural con detalles únicos y
              significativos.
            </p>

            <a
              href="#coleccion"
              className="mt-8 inline-block w-full rounded-sm bg-cobre px-8 py-4 text-center text-sm uppercase tracking-wider text-white transition-colors hover:bg-cobre-oscuro sm:w-auto"
            >
              Explorar colección
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
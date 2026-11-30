import FondoVideo from "./FondoVideo";
import Reveal from "./Reveal";

export default function LlamadoFinal() {
  return (
    <section className="relative flex min-h-[70svh] items-center justify-center overflow-hidden bg-white px-6 py-24 md:px-12">
      <FondoVideo video="/videos/funcion-3.mp4" />

      <Reveal className="relative z-10 mx-auto max-w-3xl text-center">
        <h2 className="font-serif text-5xl uppercase leading-[1.05] tracking-wide text-tinta sm:text-6xl md:text-7xl">
          Encuentra la joya que cuenta tu historia
        </h2>
        <a
          href="https://www.instagram.com/naturalcraft_sv"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-block w-full rounded-sm bg-cobre px-8 py-4 text-center text-sm uppercase tracking-wider text-white transition-colors hover:bg-cobre-oscuro sm:w-auto"
        >
          Haz tu pedido
        </a>
      </Reveal>
    </section>
  );
}
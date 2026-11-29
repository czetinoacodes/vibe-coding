import { Banknote, Landmark, Truck, Wallet } from "lucide-react";
import Reveal from "./Reveal";

const mediosDePago = [
  { icono: Banknote, texto: "Pago contra entrega" },
  { icono: Landmark, texto: "Transferencia bancaria" },
  { icono: Wallet, texto: "Chivo Wallet" },
  { icono: Truck, texto: "Envíos a todo el país" },
];

export default function Funciones() {
  return (
    <section className="px-6 py-20 md:px-12 md:py-28 lg:px-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-20 md:gap-28">
        {/* Bloque 1: video a la izquierda */}
        <Reveal className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
          <video
            className="aspect-[4/5] w-full rounded-2xl object-cover"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          >
            <source src="/videos/funcion-1.mp4" type="video/mp4" />
          </video>

          <div>
            <h2 className="font-serif text-4xl uppercase leading-[1.1] tracking-wide text-tinta md:text-5xl">
              Hecho en Santa Ana, El Salvador
            </h2>
            <p className="mt-5 text-base leading-relaxed text-tinta md:text-lg">
              Natural Craft nace en 2019 en Santa Ana, del cariño por lo hecho a mano.
              Cada pieza pasa por manos santanecas que la diseñan, la arman y
              la revisan una por una, sin producción en masa.
            </p>
            <p className="mt-4 text-base leading-relaxed text-tinta md:text-lg">
              Detrás de cada joya hay un emprendimiento local, con mucha
              dedicación y corazón, que apuesta por el talento y la creatividad salvadoreña.
            </p>
          </div>
        </Reveal>

        {/* Bloque 2: invertido, video a la derecha */}
        <Reveal className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
          <video
            className="aspect-[4/5] w-full rounded-2xl object-cover md:order-2"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          >
            <source src="/videos/funcion-2.mp4" type="video/mp4" />
          </video>

          <div className="md:order-1">
            <h2 className="font-serif text-4xl uppercase leading-[1.1] tracking-wide text-tinta md:text-5xl">
              Paga fácil, recibe donde estés
            </h2>
            <p className="mt-5 text-base leading-relaxed text-tinta md:text-lg">
              Elige la forma de pago que más te acomode y recibe tu pedido en
              cualquier punto del país.
            </p>

            <ul className="mt-6 space-y-4">
              {mediosDePago.map(({ icono: Icono, texto }) => (
                <li
                  key={texto}
                  className="flex items-center gap-3 text-base text-tinta md:text-lg"
                >
                  <Icono className="size-5 text-cobre" aria-hidden="true" />
                  {texto}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
import { Star } from "lucide-react";
import Reveal from "./Reveal";

const testimonios = [
  {
    nombre: "Camila R.",
    ciudad: "Santa Ana",
    texto:
      "Amigaaa, estoy enamorada de mis aretes 😍 llegaron súper bien empacados y en persona se ven todavía más lindos. Ya hasta me preguntaron dónde los compré jajaja ✨",
  },
  {
    nombre: "Daniela M.",
    ciudad: "San Salvador",
    texto:
      "Le regalé el collar de mariposa a mi mejor amiga por su cumple y casi llora 🥹🦋 vino con su cajita y todo, un detallazo. 100% recomendadas, chicas 💛",
  },
  {
    nombre: "Fernanda L.",
    ciudad: "San Miguel",
    texto:
      "Pedí por Instagram y me llegó rapidísimo hasta San Miguel 🚚 pagué contra entrega y todo súper confiable. Ya quiero el brazalete que sigue 🤭💕",
  },
];

export default function Testimonios() {
  return (
    <section className="bg-cobre/10 px-6 py-20 md:px-12 md:py-28 lg:px-20">
      <Reveal className="mx-auto max-w-6xl">
        <h2 className="text-center font-serif text-4xl uppercase tracking-wide text-tinta md:text-5xl lg:text-6xl">
          Lo que dicen nuestras clientas
        </h2>

        <ul className="mt-12 grid gap-6 md:mt-16 md:grid-cols-3">
          {testimonios.map((testimonio) => (
            <li
              key={testimonio.nombre}
              className="flex flex-col rounded-2xl border border-cobre/30 bg-white/50 p-6 backdrop-blur-sm md:p-8"
            >
              <div
                className="flex gap-1 text-cobre"
                role="img"
                aria-label="5 de 5 estrellas"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="size-4 fill-current"
                    aria-hidden="true"
                  />
                ))}
              </div>

              <blockquote className="mt-4 flex-1 text-base leading-relaxed text-tinta">
                “{testimonio.texto}”
              </blockquote>

              <p className="mt-6 text-sm font-medium text-tinta">
                {testimonio.nombre}
                <span className="font-normal text-tinta/70">
                  {" "}
                  · {testimonio.ciudad}, El Salvador
                </span>
              </p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
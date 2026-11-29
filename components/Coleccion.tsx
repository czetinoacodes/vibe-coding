import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Reveal from "./Reveal";

const categorias = [
  { nombre: "Anillos", imagen: "/anillos.png" },
  { nombre: "Collares", imagen: "/collares.png" },
  { nombre: "Aretes", imagen: "/aretes.png" },
  { nombre: "Brazaletes", imagen: "/brazaletes.png" },
];

export default function Coleccion() {
  return (
    <section
      id="coleccion"
      className="bg-white px-6 py-16 md:px-12 md:py-24 lg:px-20"
    >
      <Reveal className="mx-auto max-w-6xl">
        <h2 className="text-center font-serif text-4xl text-tinta md:text-5xl">
          Explora nuestra colección
        </h2>

        <ul className="mt-8 grid grid-cols-2 gap-3 md:mt-12 md:grid-cols-4 md:gap-4">
          {categorias.map((categoria) => (
            <li
              key={categoria.nombre}
              className="group relative aspect-[5/4] overflow-hidden rounded-2xl bg-cobre/10"
            >
              <Image
                src={categoria.imagen}
                alt={categoria.nombre}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Degradado inferior para que el texto se lea */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

              <p className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-1.5 font-serif text-lg text-white md:bottom-4 md:text-xl">
                {categoria.nombre}
              </p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
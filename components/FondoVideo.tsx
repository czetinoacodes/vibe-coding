import Image from "next/image";

type FondoVideoProps = {
  prioridad?: boolean;
};

/** Imagen de respaldo + video de fondo, con transparencia sobre el blanco. */
export default function FondoVideo({ prioridad = false }: FondoVideoProps) {
  return (
    <div className="absolute inset-0 opacity-40" aria-hidden="true">
      <Image
        src="/hero.jpg"
        alt=""
        fill
        priority={prioridad}
        sizes="100vw"
        className="object-cover object-[72%_center] md:object-center"
      />
      <video
        className="absolute inset-0 h-full w-full object-cover object-[72%_center] md:object-center"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
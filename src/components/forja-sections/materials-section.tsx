import { component$ } from "@builder.io/qwik";

const materialShowcase = [
  {
    title: "Oro 18k",
    image: "/images/forja-hero-original.png",
    position: "object-[78%_52%]",
  },
  {
    title: "Plata 925",
    image: "/images/forja-process-original.png",
    position: "object-[35%_58%]",
  },
  {
    title: "Piedras naturales",
    image: "/images/forja-hero-original.png",
    position: "object-[58%_48%]",
  },
  {
    title: "Grabados y textura",
    image: "/images/forja-process-original.png",
    position: "object-[62%_42%]",
  },
] as const;

export const MaterialsSection = component$(() => {
  return (
    <section id="materiales" class="bg-[#f3eee6] py-16 text-[#17110b] sm:py-24">
      <div class="page-shell">
        <div class="mx-auto max-w-3xl text-center">
          <h2 class="font-serif text-4xl leading-tight text-[#5b3520] sm:text-5xl">
            Elige el carácter de tu pieza.
          </h2>
          <p class="mt-5 text-lg leading-8 text-[#62513e]">
            Oro, plata, piedras, grabados y texturas se escogen por intención.
            Te mostramos opciones claras para que cada detalle sostenga tu historia.
          </p>
        </div>

        <div class="mx-auto mt-10 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {materialShowcase.map((material) => (
            <figure key={material.title} class="group">
              <div class="overflow-hidden border border-[#d8c8b4] bg-[#0b0907] shadow-sm">
                <img
                  src={material.image}
                  alt={material.title}
                  class={`aspect-square w-full object-cover transition duration-500 group-hover:scale-105 ${material.position}`}
                  width={768}
                  height={768}
                />
              </div>
              <figcaption class="mt-4 text-center font-serif text-2xl text-[#5b3520]">
                {material.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
});

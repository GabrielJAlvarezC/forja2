import { component$ } from "@builder.io/qwik";
import { categories } from "./shared";

export const PiecesSection = component$(() => {
  return (
    <section id="piezas" class="bg-[#f3eee6] py-16 text-[#17110b] sm:py-24">
      <div class="page-shell">
        <div class="grid gap-10 lg:grid-cols-[0.86fr_1.14fr]">
          <div class="lg:sticky lg:top-8 lg:self-start">
            <h2 class="max-w-lg font-serif text-4xl leading-tight sm:text-5xl">
              Empieza por la pieza. Nosotros encontramos la forma.
            </h2>
          </div>
          <div class="grid gap-4 sm:grid-cols-2">
            {categories.map((category) => (
              <article key={category.title} class="overflow-hidden border border-[#d8c8b4] bg-white shadow-sm transition hover:-translate-y-1 hover:border-[#b5844f]">
                <img
                  src={category.image}
                  alt={category.title}
                  class={`h-44 w-full object-cover ${category.position}`}
                  width={1536}
                  height={1024}
                />
                <div class="p-7">
                  <h3 class="font-serif text-3xl">{category.title}</h3>
                  <p class="mt-4 leading-7 text-[#62513e]">{category.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});

import { component$ } from "@builder.io/qwik";
import { reviews, whatsappUrl } from "./shared";

export const StoriesSection = component$(() => {
  return (
    <section id="historias" class="bg-[#080705] py-16 sm:py-24">
      <div class="page-shell">
        <div class="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 class="max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">
              La joya final se parece a quien la pidió.
            </h2>
          </div>
          <a class="text-sm font-semibold text-[#e8c28d] hover:text-stone-100" href={whatsappUrl}>
            Pedir asesoría
          </a>
        </div>
        <div class="grid gap-5 md:grid-cols-2">
          {reviews.map((review) => (
            <blockquote key={review.detail} class="border border-stone-800 bg-[#11100d] p-8">
              <p class="font-serif text-2xl leading-snug text-stone-100">“{review.quote}”</p>
              <footer class="mt-8 text-sm font-semibold text-[#d6a366]">
                {review.name} · {review.detail}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
});

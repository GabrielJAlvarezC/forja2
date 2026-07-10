import { component$ } from "@builder.io/qwik";
import { whatsappUrl } from "./shared";

export const FinalCtaSection = component$(() => {
  return (
    <section class="relative overflow-hidden bg-[#130f0a] py-20 sm:py-28">
      <div class="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d6a366] to-transparent" />
      <div class="page-shell grid items-center gap-10 lg:grid-cols-[1fr_0.85fr]">
        <div>
          <h2 class="max-w-3xl font-serif text-5xl leading-none sm:text-5xl">
            Trae la historia.
            <span class="block text-[#e8c28d]">Forjamos la pieza.</span>
          </h2>
        </div>
        <div class="border border-[#c99a62]/40 bg-[#0b0907] p-7 sm:p-9">
          <p class="font-serif text-3xl">Forja 2</p>
          <p class="mt-2 text-sm font-medium text-stone-500">
            Diseño personalizado en Colombia
          </p>
          <p class="mt-7 leading-8 text-stone-300">
            Escríbenos qué quieres crear, para quién es y cuándo lo necesitas.
            Te respondemos con una ruta clara para empezar.
          </p>
          <a
            class="mt-8 flex w-full justify-center rounded-full bg-[#e1ae70] px-7 py-4 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:bg-[#f1c98f]"
            href={whatsappUrl}
          >
            Crear mi pieza única
          </a>
        </div>
      </div>
    </section>
  );
});

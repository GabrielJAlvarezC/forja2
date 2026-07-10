/* eslint-disable qwik/jsx-img */
import { component$ } from "@builder.io/qwik";
import { whatsappUrl } from "./shared";

export const SiteHeader = component$(() => {
  return (
    <header class="inset-x-0 top-0 z-50 border-b border-white/10 bg-[#080705]/88 backdrop-blur-xl">
      <div class="page-shell flex items-center justify-between py-4">
        <a href="#" class="block" aria-label="Forja 2">
          <img
            src="/forja2.png"
            alt="Forja 2"
            class="h-20 w-auto object-contain"
            width={270}
            height={165}
          />
        </a>
        <nav class="hidden items-center gap-8 text-sm font-medium text-stone-300 md:flex">
          <a class="hover:text-[#e8c28d]" href="#piezas">Piezas</a>
          <a class="hover:text-[#e8c28d]" href="#proceso">Proceso</a>
          <a class="hover:text-[#e8c28d]" href="#materiales">Materiales</a>
          <a class="hover:text-[#e8c28d]" href="#historias">Historias</a>
        </nav>
        <a
          class="rounded-full bg-[#e1ae70] px-5 py-3 text-sm font-semibold text-black shadow-[0_0_36px_rgba(225,174,112,0.22)] transition hover:-translate-y-0.5 hover:bg-[#f1c98f]"
          href={whatsappUrl}
        >
          Empezar
        </a>
      </div>
    </header>
  );
});

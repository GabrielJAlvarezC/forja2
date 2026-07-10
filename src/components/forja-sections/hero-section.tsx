/* eslint-disable qwik/jsx-img */
import { component$ } from "@builder.io/qwik";
import { whatsappUrl } from "./shared";

export const HeroSection = component$(() => {
  return (
    <section class="relative min-h-screen overflow-hidden">
      <img
        src="/images/forja-hero-original.png"
        alt="Anillo artesanal de oro sobre banco oscuro de joyería"
        class="absolute inset-0 h-full w-full object-cover"
        width={1536}
        height={1024}
      />
      <div class="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,7,5,0.97),rgba(8,7,5,0.78)_44%,rgba(8,7,5,0.22)),linear-gradient(0deg,rgba(8,7,5,0.96),transparent_34%)]" />
      <div class="page-shell relative grid min-h-[calc(100vh-5rem)] content-center pb-16">
        <div class="max-w-2xl">
          <h1 class="font-serif max-w-[20ch] text-5xl leading-[0.95] text-stone-50">
            Diseña una joya que no existe todavía.
          </h1>
          <p class="mt-7 max-w-xl text-lg leading-8 text-stone-300">
            Forja 2 convierte historias personales en anillos, argollas y dijes
            hechos a mano en oro 18k y plata 925.
          </p>
          <div class="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              class="inline-flex justify-center rounded-full bg-stone-100 px-7 py-4 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:bg-[#f2ca91]"
              href={whatsappUrl}
            >
              Crea tu pieza
            </a>
            <a
              class="inline-flex justify-center rounded-full border border-stone-500 px-7 py-4 text-sm font-semibold text-stone-100 transition hover:border-[#d6a366] hover:text-[#e8c28d]"
              href="#proceso"
            >
              Ver cómo funciona
            </a>
          </div>
        </div>
      </div>
    </section>
  );
});

/* eslint-disable qwik/jsx-img */
import { component$ } from "@builder.io/qwik";
import { whatsappUrl } from "./shared";

export const MaterialGuidanceSection = component$(() => {
  return (
    <section class="relative overflow-hidden bg-[#0b0907] text-stone-100">
      <div class="grid w-full lg:grid-cols-[0.95fr_1.05fr]">
        <div class="min-h-[420px] bg-[#f3eee6] lg:min-h-[640px]">
          <img
            src="/images/forja-hero-original.png"
            alt="Anillos artesanales en oro sobre banco de joyería oscuro"
            class="h-full w-full object-cover mix-blend-multiply lg:mix-blend-normal"
            width={1536}
            height={1024}
          />
        </div>
        <div class="grid content-center bg-[#14100b] px-6 py-16 sm:px-10 lg:px-20">
          <h2 class="max-w-xl font-serif text-4xl leading-tight text-[#f5ead9] sm:text-5xl">
            Clásica, discreta o completamente inesperada.
          </h2>
          <p class="mt-7 max-w-xl text-lg leading-8 text-stone-300">
            Te ayudamos a escoger el metal, la textura, el brillo y los detalles
            que mejor sostienen la historia de la pieza. Algunas joyas piden
            oro limpio; otras necesitan una marca, una piedra o un acabado con
            memoria.
          </p>
          <div class="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              class="inline-flex items-center justify-center rounded-full bg-[#e1ae70] px-6 py-3 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:bg-[#f1c98f]"
              href="#materiales"
            >
              Ver materiales
            </a>
            <a
              class="inline-flex items-center justify-center rounded-full border border-[#8f6534] px-6 py-3 text-sm font-semibold text-[#e8c28d] transition hover:-translate-y-0.5 hover:border-[#e1ae70] hover:text-stone-100"
              href={whatsappUrl}
            >
              Hablar de mi diseño
            </a>
          </div>
        </div>
      </div>
      <div class="page-shell relative z-10 -mt-10 hidden lg:block">
        <div class="mx-auto max-w-6xl border border-[#d8c8b4] bg-[#f8f1e8] px-10 py-10 text-[#17110b] shadow-2xl shadow-black/20">
          <div class="grid gap-8 md:grid-cols-3">
            <div>
              <h3 class="font-serif text-2xl">Material con intención</h3>
              <p class="mt-3 leading-7 text-[#62513e]">
                Oro, plata y detalles elegidos por significado, no por catálogo.
              </p>
            </div>
            <div>
              <h3 class="font-serif text-2xl">Acabado a medida</h3>
              <p class="mt-3 leading-7 text-[#62513e]">
                Pulido, textura antigua o brillo suave según el carácter de la pieza.
              </p>
            </div>
            <div>
              <h3 class="font-serif text-2xl">Asesoría cercana</h3>
              <p class="mt-3 leading-7 text-[#62513e]">
                Te mostramos opciones claras antes de pasar al taller.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

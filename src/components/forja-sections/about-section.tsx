/* eslint-disable qwik/jsx-img */
import { component$ } from "@builder.io/qwik";

export const AboutSection = component$(() => {
  return (
    <section class="bg-[#f3eee6] py-20 text-[#17110b] sm:py-28">
      <div class="page-shell grid items-center gap-10 lg:grid-cols-[0.78fr_1.05fr_0.78fr]">
        <div class="hidden overflow-hidden border border-[#c7aa86] bg-[#0b0907] shadow-2xl shadow-[#5b3520]/15 [clip-path:polygon(16%_0,100%_0,100%_80%,80%_100%,0_100%,0_20%)] lg:block">
          <img
            src="/images/forja-process-original.png"
            alt="Detalle de boceto y anillo en el taller"
            class="aspect-[4/5] w-full object-cover"
            width={1024}
            height={1536}
          />
        </div>

        <div class="mx-auto max-w-2xl text-center">
          <h2 class="font-serif text-4xl leading-tight text-[#5b3520] sm:text-5xl">
            Joyeros, diseñadores y buenos escuchas.
          </h2>
          <p class="mt-7 text-lg leading-8 text-[#62513e]">
            No empezamos por un molde. Empezamos por una conversación: lo que
            quieres guardar, regalar o decir sin palabras. Cada pieza pasa por
            manos reales, decisiones de oficio y detalles que se sienten tuyos
            antes de tocar el metal.
          </p>
          <a
            href="#proceso"
            class="mt-8 inline-flex items-center justify-center rounded-full border border-[#9b6b32] px-6 py-3 text-sm font-semibold text-[#5b3520] transition hover:-translate-y-0.5 hover:bg-[#e1ae70] hover:text-black"
          >
            Conoce el proceso
          </a>
        </div>

        <div class="hidden overflow-hidden border border-[#c7aa86] bg-[#0b0907] shadow-2xl shadow-[#5b3520]/15 lg:block">
          <img
            src="/images/forja-hero-original.png"
            alt="Trabajo artesanal de joyería personalizada"
            class="aspect-[5/4] w-full object-cover"
            width={1536}
            height={1024}
          />
        </div>
      </div>
    </section>
  );
});

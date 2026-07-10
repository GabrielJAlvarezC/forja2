/* eslint-disable qwik/jsx-img */
import { component$ } from "@builder.io/qwik";
import { processSteps } from "./shared";

export const ProcessSection = component$(() => {
  return (
    <section id="proceso" class="bg-[#080705] py-16 sm:py-24">
      <div class="page-shell">
        <div class="grid items-center gap-12 lg:grid-cols-[1fr_0.95fr]">
          <div>
            <h2 class="max-w-2xl font-serif text-4xl leading-tight text-stone-50 sm:text-5xl">
              Un proceso guiado, como diseñar con un joyero al lado.
            </h2>
            <div class="mt-10 grid gap-y-11 sm:grid-cols-2 sm:gap-x-8 lg:gap-x-10">
              {processSteps.map(([number, title, copy], index) => (
                <article key={number} class="relative text-center sm:text-left">
                  {index % 2 === 0 && (
                    <div class="absolute left-[74px] right-0 top-12 hidden h-px bg-[#8f6534] sm:block" />
                  )}
                  <div class="relative z-10 mx-auto grid size-24 place-items-center bg-[#080705] text-[#d6a366] sm:mx-0">
                    {number === "1" && (
                      <svg viewBox="0 0 96 96" class="size-20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M18 31c0-12 11-21 26-21s26 9 26 21-11 21-26 21c-4 0-8-.6-12-2L18 57l5-13c-3-4-5-8-5-13Z" />
                        <path d="M53 46c3-6 10-10 18-10 11 0 20 7 20 17s-9 17-20 17c-3 0-6-.5-9-2l-11 6 4-11c-3-3-4-6-4-10 0-2 .2-5 2-7Z" />
                        <path d="M35 29h18M35 38h12M66 53h12M60 53l6-6M60 53l6 6" />
                      </svg>
                    )}
                    {number === "2" && (
                      <svg viewBox="0 0 96 96" class="size-20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M35 74c9-9 17-19 23-31l12-24 9 5-14 23c-7 12-16 23-27 32l-12 3 9-8Z" />
                        <path d="M59 22l18 10M38 72l-7-7M23 82c2-12 0-24-6-35" />
                        <path d="M18 47c6 4 13 4 21 0M36 18l7 18M24 27l18 7" />
                      </svg>
                    )}
                    {number === "3" && (
                      <svg viewBox="0 0 96 96" class="size-20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M48 10 83 34 48 86 13 34 48 10Z" />
                        <path d="M13 34h70M29 34l19 52 19-52M30 34l18-24 18 24" />
                      </svg>
                    )}
                    {number === "4" && (
                      <svg viewBox="0 0 96 96" class="size-20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M25 31 68 22l12 10-42 10-13-11Z" />
                        <path d="M25 31v43l14 12V42M80 32v43L39 86" />
                        <path d="M39 61c4-7 12-12 21-12s17 5 21 12M50 65c2-4 6-7 10-7s8 3 10 7M56 50l4-9 4 9" />
                      </svg>
                    )}
                  </div>
                  <p class="mt-4 text-sm font-semibold text-[#d6a366]">
                    Paso {number}
                  </p>
                  <h3 class="mt-3 font-serif text-2xl text-stone-50">{title}</h3>
                  <p class="mx-auto mt-3 max-w-[260px] text-sm leading-6 text-stone-400 sm:mx-0">
                    {copy}
                  </p>
                </article>
              ))}
            </div>
          </div>
          <div class="relative">
            <div class="border border-[#3b2a19] bg-[#15110c] p-3 shadow-2xl shadow-black/50">
              <img
                src="/images/forja-process-original.png"
                alt="Boceto y anillo artesanal en proceso sobre mesa de trabajo"
                class="aspect-[4/5] w-full object-cover"
                width={1024}
                height={1536}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

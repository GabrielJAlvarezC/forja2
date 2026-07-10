import { component$ } from "@builder.io/qwik";

export const AssuranceSection = component$(() => {
  return (
    <section class="bg-[#f3eee6] py-16 text-[#17110b] sm:py-24">
      <div class="page-shell grid gap-6 lg:grid-cols-3">
        <article class="border border-[#d8c8b4] bg-white p-8">
          <p class="text-sm font-semibold text-[#9b6b32]">
            Presupuesto claro
          </p>
          <h3 class="mt-5 font-serif text-3xl">Sin sorpresas</h3>
          <p class="mt-4 leading-7 text-[#62513e]">
            Definimos material, alcance y tiempo antes de fabricar.
          </p>
        </article>
        <article class="border border-[#d8c8b4] bg-white p-8">
          <p class="text-sm font-semibold text-[#9b6b32]">
            Avances reales
          </p>
          <h3 class="mt-5 font-serif text-3xl">Ves el proceso</h3>
          <p class="mt-4 leading-7 text-[#62513e]">
            Compartimos momentos clave del diseño y producción.
          </p>
        </article>
        <article class="border border-[#d8c8b4] bg-white p-8">
          <p class="text-sm font-semibold text-[#9b6b32]">
            Hecho para durar
          </p>
          <h3 class="mt-5 font-serif text-3xl">Cuidado posterior</h3>
          <p class="mt-4 leading-7 text-[#62513e]">
            Te entregamos recomendaciones para conservar tu pieza.
          </p>
        </article>
      </div>
    </section>
  );
});

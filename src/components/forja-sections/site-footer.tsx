/* eslint-disable qwik/jsx-img */
import { component$ } from "@builder.io/qwik";

export const SiteFooter = component$(() => {
  return (
    <footer class="border-t border-[#34271b] bg-[#080705] py-14 text-stone-300">
      <div class="page-shell grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <img
            src="/forja2.png"
            alt="Forja 2"
            class="h-28 w-auto object-contain"
            width={270}
            height={165}
          />
        </div>
        <address class="not-italic leading-8 text-stone-400 md:text-right">
          <p class="text-lg font-semibold text-[#e8c28d]">Bogotá</p>
          <p>Carrera 6 # 12-34</p>
          <p>Oficina 401</p>
          <p>Edificio Rojas Parra</p>
        </address>
      </div>
    </footer>
  );
});

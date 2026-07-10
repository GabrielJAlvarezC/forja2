import { component$ } from "@builder.io/qwik";
import { benefits } from "./shared";

export const BenefitsBar = component$(() => {
  return (
    <section class="-mt-px border-y border-[#34271b] bg-[#120f0b]">
      <div class="page-shell grid divide-y divide-[#34271b] md:grid-cols-3 md:divide-x md:divide-y-0">
        {benefits.map((benefit) => (
          <div key={benefit} class="py-6 text-center text-sm font-semibold text-[#e8c28d]">
            {benefit}
          </div>
        ))}
      </div>
    </section>
  );
});

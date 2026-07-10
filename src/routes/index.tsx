import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import {
  AboutSection,
  AssuranceSection,
  BenefitsBar,
  FinalCtaSection,
  HeroSection,
  MaterialGuidanceSection,
  MaterialsSection,
  PiecesSection,
  ProcessSection,
  SiteFooter,
  SiteHeader,
  StoriesSection,
} from "~/components/forja-sections/index";

export default component$(() => {
  return (
    <main class="min-h-screen bg-[#080705] text-stone-100">
      <SiteHeader />
      <HeroSection />
      <BenefitsBar />
      <PiecesSection />
      <ProcessSection />
      <MaterialsSection />
      <MaterialGuidanceSection />
      <AssuranceSection />
      <AboutSection />
      <StoriesSection />
      <FinalCtaSection />
      <SiteFooter />
    </main>
  );
});

export const head: DocumentHead = {
  title: "Forja 2 | Joyería personalizada",
  meta: [
    {
      name: "description",
      content:
        "Forja 2 diseña joyería personalizada en oro 18k y plata 925, hecha a mano en Bogotá desde historias personales.",
    },
  ],
};

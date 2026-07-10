export const whatsappUrl =
  "https://wa.me/573001234567?text=Hola%20Forja%202%2C%20quiero%20dise%C3%B1ar%20una%20joya%20personalizada.";

export const benefits = [
  "Diseño 1:1 contigo",
  "Oro 18k y plata 925",
  "Hecho a mano en Bogotá",
] as const;

export const categories = [
  {
    title: "Anillos sello",
    copy: "Iniciales, símbolos, familia y carácter.",
    image: "/images/forja-hero-original.png",
    position: "object-[68%_52%]",
  },
  {
    title: "Argollas",
    copy: "Promesas grabadas para todos los días.",
    image: "/images/forja-hero-original.png",
    position: "object-[82%_44%]",
  },
  {
    title: "Dijes",
    copy: "Pequeños relicarios de historia personal.",
    image: "/images/forja-process-original.png",
    position: "object-[30%_58%]",
  },
  {
    title: "Piezas únicas",
    copy: "Encargos desde boceto, sin catálogo.",
    image: "/images/forja-process-original.png",
    position: "object-[58%_45%]",
  },
] as const;

export const processSteps = [
  ["1", "Exploramos tu historia", "Símbolos, fechas, iniciales y referencias que dan dirección."],
  ["2", "Boceto y diseño", "Aterrizamos proporción, material, grabado y presupuesto."],
  ["3", "Detalles perfectos", "Afinamos volumen, textura, piedra y acabado antes de forjar."],
  ["4", "Forjamos la pieza", "Fabricamos, pulimos y entregamos una joya irrepetible."],
] as const;

export const materials = [
  "Oro amarillo 18k",
  "Plata 925",
  "Piedras naturales",
  "Grabado interior",
  "Acabado espejo",
  "Textura antigua",
] as const;

export const reviews = [
  {
    quote:
      "Llegué con una idea muy simple y terminó siendo una pieza que se siente familiar. El proceso fue cercano, claro y muy cuidado.",
    name: "Cliente Forja 2",
    detail: "Anillo personalizado",
  },
  {
    quote:
      "No quería comprar algo ya hecho. Quería que la joya tuviera intención, y eso fue exactamente lo que recibí.",
    name: "Pedido en Bogotá",
    detail: "Argolla con grabado",
  },
] as const;

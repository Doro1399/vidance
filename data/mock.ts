export type UniverseId = "ballet" | "latino" | "suite";

export const universes = [
  {
    id: "ballet" as const,
    name: "Vidance Ballet",
    tagline: "Técnica, alineación y expresión",
    description:
      "Una base sólida con enfoque en el respeto al cuerpo. Progresión clara, vocabulario clásico y espacio para crecer con calma.",
    accent: "from-cream-200 via-rose/20 to-cream-100",
    border: "border-rose/20",
  },
  {
    id: "latino" as const,
    name: "Vidance Latino",
    tagline: "Ritmo, musicalidad y comunidad",
    description:
      "Salsa, bachata y ritmos latinos con pedagogía estructurada. Aquí el baile social se vive con estilo, sin perder la técnica.",
    accent: "from-cream-200 via-sand/30 to-cream-100",
    border: "border-sand/40",
  },
  {
    id: "suite" as const,
    name: "Vidance Suite",
    tagline: "Contemporáneo, floor y bienestar en movimiento",
    description:
      "Exploración creativa, fuerza funcional y consciencia corporal. Ideal para quien busca fluidez, presencia y una práctica integral.",
    accent: "from-cream-200 via-plum/15 to-cream-100",
    border: "border-plum/25",
  },
];

export const programs = [
  {
    id: "ballet-fundamentos",
    universe: "ballet" as UniverseId,
    title: "Ballet — Fundamentos",
    level: "Principiante",
    age: "Adolescentes y adultos",
    duration: "75 min",
    frequency: "2 veces por semana",
    description:
      "Postura, pies y port de bras desde cero. Grupos reducidos para corregir con detalle.",
  },
  {
    id: "ballet-intermedio",
    universe: "ballet" as UniverseId,
    title: "Ballet — Intermedio",
    level: "Intermedio",
    age: "Adultos",
    duration: "90 min",
    frequency: "3 veces por semana",
    description:
      "Variantes, saltos suaves y trabajo al centro con progresión segura.",
  },
  {
    id: "latino-social",
    universe: "latino" as UniverseId,
    title: "Salsa y bachata — Social con base",
    level: "Multinivel",
    age: "Adultos",
    duration: "60 min",
    frequency: "Clases sueltas o paquete",
    description:
      "Figuras limpias, conexión con la pareja y musicalidad sin apuros.",
  },
  {
    id: "latino-ladies",
    universe: "latino" as UniverseId,
    title: "Estilo y técnica — Grupo femenino",
    level: "Intermedio",
    age: "Adultos",
    duration: "55 min",
    frequency: "1 vez por semana",
    description:
      "Líneas, giros controlados y confianza en la pista.",
  },
  {
    id: "suite-contempo",
    universe: "suite" as UniverseId,
    title: "Contemporáneo — Exploración",
    level: "Principiante / intermedio",
    age: "Adultos",
    duration: "75 min",
    frequency: "2 veces por semana",
    description:
      "Piso, peso y transiciones. Espacio para improvisar con guía.",
  },
  {
    id: "suite-floor",
    universe: "suite" as UniverseId,
    title: "Floor work y movilidad",
    level: "Multinivel",
    age: "Adultos",
    duration: "50 min",
    frequency: "1 vez por semana",
    description:
      "Fuerza amable, articulaciones y recuperación activa.",
  },
];

export type ScheduleSlot = {
  id: string;
  universe: UniverseId;
  title: string;
  level: string;
  day: "Lun" | "Mar" | "Mié" | "Jue" | "Vie" | "Sáb";
  start: string;
  end: string;
  room: string;
  spotsLeft: number;
};

export const scheduleSlots: ScheduleSlot[] = [
  {
    id: "1",
    universe: "ballet",
    title: "Ballet — Fundamentos",
    level: "Principiante",
    day: "Lun",
    start: "18:00",
    end: "19:15",
    room: "Sala A",
    spotsLeft: 4,
  },
  {
    id: "2",
    universe: "latino",
    title: "Salsa — Técnica y social",
    level: "Intermedio",
    day: "Lun",
    start: "19:30",
    end: "20:30",
    room: "Sala B",
    spotsLeft: 6,
  },
  {
    id: "3",
    universe: "suite",
    title: "Contemporáneo",
    level: "Intermedio",
    day: "Mar",
    start: "17:30",
    end: "18:45",
    room: "Sala A",
    spotsLeft: 3,
  },
  {
    id: "4",
    universe: "ballet",
    title: "Ballet — Intermedio",
    level: "Intermedio",
    day: "Mar",
    start: "19:00",
    end: "20:30",
    room: "Sala A",
    spotsLeft: 2,
  },
  {
    id: "5",
    universe: "latino",
    title: "Bachata — Fundamentos",
    level: "Principiante",
    day: "Mié",
    start: "18:15",
    end: "19:15",
    room: "Sala B",
    spotsLeft: 8,
  },
  {
    id: "6",
    universe: "suite",
    title: "Floor work",
    level: "Multinivel",
    day: "Jue",
    start: "07:30",
    end: "08:20",
    room: "Sala C",
    spotsLeft: 5,
  },
  {
    id: "7",
    universe: "ballet",
    title: "Ballet — Fundamentos",
    level: "Principiante",
    day: "Jue",
    start: "18:00",
    end: "19:15",
    room: "Sala A",
    spotsLeft: 5,
  },
  {
    id: "8",
    universe: "latino",
    title: "Estilo — Grupo femenino",
    level: "Intermedio",
    day: "Vie",
    start: "18:45",
    end: "19:40",
    room: "Sala B",
    spotsLeft: 4,
  },
  {
    id: "9",
    universe: "suite",
    title: "Contemporáneo — Exploración",
    level: "Principiante",
    day: "Sáb",
    start: "10:00",
    end: "11:15",
    room: "Sala A",
    spotsLeft: 7,
  },
];

export const testimonials = [
  {
    id: "t1",
    quote:
      "Me gusta que no te apuran: explican el porqué de cada ejercicio y sientes que cuidan tu cuerpo.",
    name: "Mariana R.",
    role: "Adulta, Ballet fundamentos",
  },
  {
    id: "t2",
    quote:
      "Llevé a mi hija por curiosidad y se quedó. El ambiente es ordenado, cálido y muy profesional.",
    name: "Laura G.",
    role: "Madre de familia, CDMX",
  },
  {
    id: "t3",
    quote:
      "En latino había probado otros lados; aquí por fin entendí la base sin sentirme fuera de lugar.",
    name: "Andrea V.",
    role: "Salsa y bachata",
  },
];

export const teachers = [
  {
    id: "e1",
    name: "Equipo pedagógico Vidance",
    role: "Dirección artística y maestrías invitadas",
    bio:
      "Profesoras y profesores con trayectoria escénica y formación continua. Rotamos maestros invitados para enriquecer cada pilar sin perder la línea del estudio.",
  },
];

export const studios = [
  {
    id: "s1",
    name: "Sala A — Estudio principal",
    detail:
      "Barras de doble altura, piso técnico y luz natural filtrada. Ideal para ballet y contemporáneo.",
  },
  {
    id: "s2",
    name: "Sala B — Ritmo",
    detail:
      "Espacio íntimo para parejas y grupos medianos. Sonido pensado para clases sociales.",
  },
  {
    id: "s3",
    name: "Sala C — Floor y bienestar",
    detail:
      "Superficie acolchada, materiales auxiliares y ambiente calmado para recuperación y floor work.",
  },
];

export const contactInfo = {
  address: "Col. Roma Norte, Ciudad de México (dirección de demostración)",
  phone: "+52 55 0000 0000",
  email: "hola@vidance.mx",
  hours: "Lun — Sáb, 9:00 — 21:00",
};

export const socialLinks = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "WhatsApp", href: "https://wa.me/5255000000000" },
];

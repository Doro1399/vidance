import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScheduleBoard } from "@/components/schedule/ScheduleBoard";

export const metadata: Metadata = {
  title: "Horarios y reservas",
  description:
    "Consulta la semana tipo en Vidance: disciplina, nivel, sala y cupos. Reserva ilustrativa en la maqueta.",
};

export default function SchedulePage() {
  return (
    <div className="py-14 md:py-20">
      <Container>
        <SectionHeading
          eyebrow="Horarios"
          title="Organiza tu semana con claridad"
          description="Filtra por disciplina, día y nivel. Los botones de reserva son demostración: más adelante enlazaremos tu cuenta y pagos."
        />
        <div className="mt-12">
          <ScheduleBoard />
        </div>
      </Container>
    </div>
  );
}

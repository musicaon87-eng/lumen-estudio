"use client";

import { ArrowLeft, CircuitBoard, Hammer, Microscope, Network, Puzzle } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Catalog } from "@/components/taller/Catalog";
import { CircuitLab } from "@/components/taller/Circuits";
import { CircuitBuilder } from "@/components/taller/builder/CircuitBuilder";
import { DiagramGuide } from "@/components/taller/DiagramGuide";
import { CapacitorReader, LedQuiz, ResistorCalculator } from "@/components/taller/Readers";

function Section({ id, icon, title, subtitle, children }: { id: string; icon: ReactNode; title: string; subtitle: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="flex items-center gap-2 font-serif text-2xl">
        <span className="text-accent-deep">{icon}</span>
        {title}
      </h2>
      <p className="mb-4 mt-1 text-parchment-dim">{subtitle}</p>
      {children}
    </section>
  );
}

export default function TallerPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-12">
      <div>
        <Link href="/materias/circuitos" className="mb-5 inline-flex items-center gap-2 text-sm text-parchment-dim hover:text-parchment">
          <ArrowLeft size={16} /> Circuitos
        </Link>
        <p className="text-sm text-accent-deep">Circuitos · laboratorio</p>
        <h1 className="font-serif text-4xl leading-tight">Taller de componentes</h1>
        <p className="mt-2 max-w-2xl text-lg text-parchment-dim">Conoce cada componente como se ve en la mano y como se dibuja en un diagrama, aprende a leerlos y arma circuitos que puedes encender.</p>
        <nav className="no-scrollbar mt-4 flex gap-2 overflow-x-auto text-sm">
          {[
            ["armar", "Arma tu circuito"],
            ["componentes", "Componentes"],
            ["leer", "Cómo leerlos"],
            ["circuitos", "Circuitos"],
            ["diagrama", "Leer un diagrama"],
          ].map(([id, label]) => (
            <a key={id} href={`#${id}`} className="shrink-0 rounded-full border border-line bg-surface px-3 py-1.5 text-parchment-dim hover:text-parchment">
              {label}
            </a>
          ))}
        </nav>
      </div>

      <Section id="armar" icon={<Hammer size={22} />} title="Arma tu circuito" subtitle="Arrastra piezas a la protoboard, únelas con cables y mira si funciona, si algo se quema y por qué. Todo se calcula con las leyes de Ohm y Kirchhoff.">
        <CircuitBuilder />
      </Section>

      <Section id="componentes" icon={<Puzzle size={22} />} title="Componentes" subtitle="Elige uno: verás cómo es en la realidad (con sus partes señaladas), su símbolo y cómo identificarlo.">
        <Catalog />
      </Section>

      <Section id="leer" icon={<Microscope size={22} />} title="Cómo leerlos" subtitle="Calculadoras para descifrar los códigos impresos y un juego para no confundir las patas del LED.">
        <div className="grid gap-4 lg:grid-cols-2">
          <ResistorCalculator />
          <div className="space-y-4">
            <CapacitorReader />
            <LedQuiz />
          </div>
        </div>
      </Section>

      <Section id="circuitos" icon={<CircuitBoard size={22} />} title="Circuitos de ejemplo" subtitle="Cambia entre la vista protoboard y la vista esquemática. Enciende el interruptor y mueve los valores: la corriente se calcula con la ley de Ohm.">
        <CircuitLab />
      </Section>

      <Section id="diagrama" icon={<Network size={22} />} title="Cómo leer un diagrama" subtitle="Cada símbolo representa un componente real. Toca un símbolo o un componente para ver su pareja.">
        <DiagramGuide />
      </Section>
    </div>
  );
}

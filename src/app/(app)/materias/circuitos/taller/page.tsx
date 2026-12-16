"use client";

import { Activity, ArrowLeft, Cpu, CircuitBoard, Hammer, Microscope, Network, Palette, Puzzle, Zap } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Catalog } from "@/components/taller/Catalog";
import { CircuitLab } from "@/components/taller/Circuits";
import { CircuitBuilder } from "@/components/taller/builder/CircuitBuilder";
import { DiagramGuide } from "@/components/taller/DiagramGuide";
import { Osciloscopio } from "@/components/taller/osciloscopio";
import { CapacitorQuiz, CeramicBuilder, ElectrolyticGuide, UnitLadder } from "@/components/taller/CapacitorLearn";
import { Calc555, GatePlayground, IcReader, PartNumberDecoder } from "@/components/taller/Integrados";
import { LedQuiz, ResistorCalculator } from "@/components/taller/Readers";
import { ResistorGuide, ResistorQuiz } from "@/components/taller/ResistorLearn";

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
            ["resistencias", "Resistencias"],
            ["capacitores", "Capacitores"],
            ["integrados", "Integrados"],
            ["leer", "LED"],
            ["circuitos", "Circuitos"],
            ["diagrama", "Leer un diagrama"],
            ["osciloscopio", "Osciloscopio"],
          ].map(([id, label]) => (
            <a key={id} href={`#${id}`} className="shrink-0 rounded-full border border-line bg-surface px-3 py-1.5 text-parchment-dim hover:text-parchment">
              {label}
            </a>
          ))}
        </nav>
      </div>

      <Section id="armar" icon={<Hammer size={22} />} title="Arma tu circuito" subtitle="Más de 20 piezas: sensores, transistores, relés, capacitores e integrados. Arrástralas a la protoboard, únelas con cables y mira si funciona, si algo se quema y por qué. Todo se calcula con las leyes de Ohm y Kirchhoff, y los capacitores y el 555 avanzan en el tiempo.">
        <CircuitBuilder />
      </Section>

      <Section id="componentes" icon={<Puzzle size={22} />} title="Componentes" subtitle="Elige uno: verás cómo es en la realidad (con sus partes señaladas), su símbolo y cómo identificarlo.">
        <Catalog />
      </Section>

      <Section id="resistencias" icon={<Palette size={22} />} title="Código de colores de las resistencias" subtitle="Por qué usan colores, cómo recordarlos, por qué lado empezar y práctica con puntaje.">
        <div className="space-y-4">
          <ResistorGuide />
          <div className="grid gap-4 lg:grid-cols-2 [&>*]:min-w-0">
            <ResistorCalculator />
            <ResistorQuiz />
          </div>
        </div>
      </Section>

      <Section id="capacitores" icon={<Zap size={22} />} title="Cómo leer capacitores" subtitle="Cerámicos con código de 3 cifras, electrolíticos con polaridad, unidades y práctica.">
        <div className="grid gap-4 lg:grid-cols-2 [&>*]:min-w-0">
          <CeramicBuilder />
          <ElectrolyticGuide />
          <UnitLadder />
          <CapacitorQuiz />
        </div>
      </Section>

      <Section id="integrados" icon={<Cpu size={22} />} title="Circuitos integrados" subtitle="Cómo encontrar la pata 1, qué significa el código impreso, compuertas lógicas y el famoso 555.">
        <div className="grid gap-4 lg:grid-cols-2 [&>*]:min-w-0">
          <IcReader />
          <PartNumberDecoder />
          <GatePlayground />
          <Calc555 />
        </div>
      </Section>

      <Section id="leer" icon={<Microscope size={22} />} title="Las patas del LED" subtitle="Un juego rápido para no confundir el ánodo con el cátodo.">
        <div className="max-w-md">
          <LedQuiz />
        </div>
      </Section>

      <Section id="circuitos" icon={<CircuitBoard size={22} />} title="Circuitos de ejemplo" subtitle="Cambia entre la vista protoboard y la vista esquemática. Enciende el interruptor y mueve los valores: la corriente se calcula con la ley de Ohm.">
        <CircuitLab />
      </Section>

      <Section id="diagrama" icon={<Network size={22} />} title="Cómo leer un diagrama" subtitle="Lee circuitos reales paso a paso, conoce más de 40 símbolos (IEC y ANSI) y las reglas para entender cualquier plano.">
        <DiagramGuide />
      </Section>

      <Section id="osciloscopio" icon={<Activity size={22} />} title="El osciloscopio" subtitle="El instrumento que dibuja la electricidad en el tiempo: pruébalo con un generador de funciones, conoce cada perilla, mira cómo funciona por dentro, sus tipos y practica leer la pantalla.">
        <Osciloscopio />
      </Section>
    </div>
  );
}

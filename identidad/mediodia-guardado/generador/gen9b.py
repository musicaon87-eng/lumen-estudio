import json
from gen4 import c, stage_board, page
from mirador import scene
u = dict(c, heroInk="#FFF6EC", heroSub="#EEF0F6", halo="rgba(34,38,80,0.55)", subBg="rgba(44,46,88,0.55)",
 scene=scene(2, "mediodia2", True), chip="Mediodía · Lluvia", greet="Buenas tardes, Ada", tagline="Mirador · con lluvia",
 alt="El mirador al mediodía con lluvia: nubes grises que cubren el cielo, gotas que caen en diagonal, ondas en el lago y el río, neblina en el valle y el gran árbol con su columpio",
 sub="Afuera llueve: buen momento para concentrarte en un tema.",
 concept="La lluvia es una capa opcional que se suma a cualquier hora sin apagarla: los colores siguen brillantes, solo algunas nubes arriba, gotas en tres profundidades que se encienden cerca del sol, la luna y los faroles, y ondas en el lago y el río.",
 swatches=[("Cielo alto", "#2C5A9C"), ("Azul claro", "#86A6D8"), ("Gota", "#E2E8F2"), ("Gota con luz", "#FFF4D8"), ("Lago", "#6FA7A6"), ("Brasa", "#C97A2E")],
 why=["Es un interruptor: se enciende sobre amanecer, mediodía, atardecer o noche.", "No apaga la escena: mantiene los colores de cada hora y las luces donde deben estar.", "Con lluvia de noche no hay luciérnagas, pero los faroles siguen encendidos."])
open('project/LluviaUI.dc.html', 'w').write(page(u))
B = [("LluviaAmanecer", "Amanecer con lluvia", "Llovizna al alba: el sol sigue asomando y las gotas brillan a su alrededor.", "amanecer"),
     ("LluviaMediodia", "Mediodía con lluvia", "Cielo azul con pocas nubes, gotas que brillan cerca del sol y ondas en el agua.", "mediodia2"),
     ("LluviaAtardecer", "Atardecer con lluvia", "Los naranjas siguen encendidos y las gotas destellan a contraluz.", "atardecer"),
     ("LluviaNoche", "Noche con lluvia", "Luna y algunas estrellas; las gotas brillan junto a los faroles.", "noche")]
for f, t, txt, tod in B:
    stage_board(f, t, "40 pomodoros", txt, 2, 100, tod, True)

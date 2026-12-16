import json
from gen4 import c, stage_board, page
from mirador import scene
u = dict(c, heroInk="#FFF6EC", heroSub="#EEF0F6", halo="rgba(20,26,44,0.6)", subBg="rgba(40,48,70,0.6)",
 scene=scene(2, "mediodia2", True), chip="Mediodía · Lluvia", greet="Buenas tardes, Ada", tagline="Mirador · con lluvia",
 alt="El mirador al mediodía con lluvia: nubes grises que cubren el cielo, gotas que caen en diagonal, ondas en el lago y el río, neblina en el valle y el gran árbol con su columpio",
 sub="Afuera llueve: buen momento para concentrarte en un tema.",
 concept="La lluvia es una capa opcional que se suma a cualquier hora del día: el cielo se cubre de nubes, caen gotas en tres profundidades, el lago y el río se llenan de ondas y sube la neblina. El paisaje y la interfaz no cambian.",
 swatches=[("Nube de lluvia", "#8A98AE"), ("Gris tormenta", "#687890"), ("Gota", "#E2E8F2"), ("Pino profundo", "#1E3B34"), ("Lago", "#6FA7A6"), ("Brasa", "#C97A2E")],
 why=["Es un interruptor: se enciende sobre amanecer, mediodía, atardecer o noche.", "El sonido y el movimiento suave de la lluvia ayudan a concentrarse.", "Con lluvia de noche no hay luciérnagas, pero los faroles siguen encendidos."])
open('project/LluviaUI.dc.html', 'w').write(page(u))
B = [("LluviaAmanecer", "Amanecer con lluvia", "El alba se nubla: gotas finas y neblina rosada sobre el lago.", "amanecer"),
     ("LluviaMediodia", "Mediodía con lluvia", "Cielo cubierto, gotas en diagonal y ondas en el lago y el río.", "mediodia2"),
     ("LluviaAtardecer", "Atardecer con lluvia", "La lluvia apaga los naranjas y el sol se esconde entre nubes.", "atardecer"),
     ("LluviaNoche", "Noche con lluvia", "Luna tenue entre nubes, sin estrellas; los faroles siguen encendidos.", "noche")]
for f, t, txt, tod in B:
    stage_board(f, t, "40 pomodoros", txt, 2, 100, tod, True)
d = json.load(open('canvas8.json'))
d['pages'].insert(0, {"id": "r9", "name": "Ronda 9 · Lluvia (opcional)"})
d['launch']['page'] = 'r9'
pos = {"LluviaUI.dc.html": (0, 0, 920, "Interfaz con lluvia (mediodía)"),
       "LluviaAmanecer.dc.html": (1360, 0, 740, "Amanecer · lluvia"), "LluviaMediodia.dc.html": (2720, 0, 740, "Mediodía · lluvia"),
       "LluviaAtardecer.dc.html": (1360, 820, 740, "Atardecer · lluvia"), "LluviaNoche.dc.html": (2720, 820, 740, "Noche · lluvia")}
for k, (x, y, h, t) in pos.items():
    d['boards'][k] = {"x": x, "y": y, "w": 1280, "h": h, "title": t, "page": "r9"}; d['order'].append(k)
d['notes']['t9'] = {"x": 0, "y": -300, "text": "Ronda 9 · La lluvia como opción sobre cada hora del día", "kind": "title1", "maxW": 4000, "page": "r9"}
json.dump(d, open('canvas9.json', 'w'), ensure_ascii=False, indent=1)

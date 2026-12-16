import json
from gen4 import c, stage_board, page
from mirador import scene
n = dict(c, heroInk="#FFF6EC", heroSub="#ECE8FA", halo="rgba(8,10,40,0.6)", subBg="rgba(26,32,80,0.6)",
 scene=scene(2, "noche"), chip="Noche", greet="Buenas noches, Ada", tagline="Mirador · noche",
 alt="Noche en el mirador en tonos índigo: luna llena sobre la cordillera nevada, cielo estrellado con vía láctea, el lago con reflejo plateado, faroles encendidos en el gran árbol y unas pocas luciérnagas en el prado",
 sub="Los faroles se encienden: una sesión tranquila antes de dormir.",
 concept="La noche en el mirador, fría, en índigo (morado que tira a azul): luna llena con su halo, un cielo lleno de estrellas y una vía láctea tenue, cumbres plateadas, neblina índigo sobre el lago y los faroles del árbol encendidos. Unas pocas luciérnagas pequeñas flotan en el prado. Oscuro y sereno para estudiar sin cansar la vista.",
 swatches=[("Noche profunda", "#060A1E"), ("Índigo noche", "#1E2C62"), ("Plata lunar", "#D8DEF6"), ("Farol", "#FFD27A"), ("Luciérnaga", "#FFF1A0"), ("Brasa", "#C97A2E")],
 why=["Todo comparte la luz de la luna: árbol, pasto y montañas en el mismo índigo, sin distraer.", "La única luz cálida son los faroles: llevan la mirada al árbol, tu progreso.", "Pocas luciérnagas y pequeñas: dan vida sin distraer."])
open('project/Noche.dc.html', 'w').write(page(n))
stage_board("NocheA", "Noche · la colina", "0 pomodoros", "Luna llena, estrellas y unas pocas luciérnagas sobre el prado.", 0, 0, "noche")
stage_board("NocheB", "Noche · tu árbol", "40 pomodoros", "Los faroles del árbol encendidos y el lago plateado por la luna.", 2, 100, "noche")
d = json.load(open('canvas7.json'))
d['pages'].insert(0, {"id": "r8", "name": "Ronda 8 · Noche"})
d['launch']['page'] = 'r8'
for k, (x, y, h, t) in {"Noche.dc.html": (0, 0, 920, "Cumbre · noche"), "NocheA.dc.html": (1360, 0, 740, "Noche · sin árbol"), "NocheB.dc.html": (1360, 820, 740, "Noche · árbol con faroles")}.items():
    d['boards'][k] = {"x": x, "y": y, "w": 1280, "h": h, "title": t, "page": "r8"}; d['order'].append(k)
d['notes']['t8'] = {"x": 0, "y": -300, "text": "Ronda 8 · El mirador de noche: luna, faroles encendidos y pocas luciérnagas", "kind": "title1", "maxW": 2640, "page": "r8"}
json.dump(d, open('canvas8.json', 'w'), ensure_ascii=False, indent=1)

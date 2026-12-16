import json
from gen4 import c, stage_board, page
from mirador import scene
base = dict(c, heroInk="#FFF6EC", heroSub="#FBE7D8", halo="rgba(34,38,80,0.55)", subBg="rgba(44,46,88,0.55)")
md = dict(base, scene=scene(2, "mediodia2"), chip="Mediodía", greet="Buenas tardes, Ada", tagline="Mirador · mediodía",
 alt="Mediodía en el mirador: cielo azul que baja a un azul con tono cálido, sol alto sobre la cordillera de cumbres rosadas, neblina suave en el lago y el gran árbol con columpio",
 sub="Desde el mirador se ve toda la cordillera: tu meta del semestre.",
 concept="El nuevo mediodía nace del amanecer que elegiste: la misma luz suave y las cumbres rosadas, pero el naranja del horizonte pasa a un azul con un toque cálido y el sol sube sobre la cordillera.",
 swatches=[("Cielo alto", "#2C5A9C"), ("Azul claro", "#86A6D8"), ("Azul cálido", "#BCC6DC"), ("Arena clara", "#EAD6C2"), ("Cumbre rosada", "#EBC9C2"), ("Brasa", "#C97A2E")],
 why=["Es tu amanecer con el horizonte en azul: más sereno para las horas largas de estudio.", "El título en letra clara sobre el cielo azul mantiene el contraste.", "Brasa sigue reservada al progreso."])
open('project/Mediodia7.dc.html', 'w').write(page(md))
at = dict(base, scene=scene(2, "atardecer"), chip="Atardecer", greet="Buenas tardes, Ada", tagline="Mirador · atardecer",
 alt="Atardecer en el mirador: cielo violeta que se vuelve rojo y naranja, el sol dorado bajando entre las montañas a contraluz, el lago encendido y el gran árbol con columpio",
 sub="El sol se esconde tras la cordillera: un último pomodoro antes de descansar.",
 concept="Atardecer intenso y anaranjado: un toque de violeta solo en lo alto, que baja a coral, naranja y dorado; el sol se esconde en el paso, las montañas quedan a contraluz y las nubes se encienden. Sombras cálidas y largas que bajan el ritmo para cerrar el día.",
 swatches=[("Violeta alto", "#3A3060"), ("Coral", "#C45E6C"), ("Naranja", "#F2874C"), ("Oro de tarde", "#FDC066"), ("Montaña al contraluz", "#4A3050"), ("Brasa", "#C97A2E")],
 why=["Los cálidos intensos avisan que el día termina sin estresar.", "Las montañas oscuras a contraluz dan profundidad y enmarcan el sol.", "Título claro sobre el cielo del atardecer: contraste alto y legible."])
open('project/Atardecer.dc.html', 'w').write(page(at))
stage_board("Mediodia7B", "Mediodía · tu árbol", "40 pomodoros", "Sol alto, horizonte azul con un toque cálido y cumbres rosadas.", 2, 100, "mediodia2")
stage_board("AtardecerA", "Atardecer · la colina", "0 pomodoros", "El sol se esconde en el paso y el lago se enciende de naranja.", 0, 0, "atardecer")
stage_board("AtardecerB", "Atardecer · tu árbol", "40 pomodoros", "Montañas a contraluz y sombras cálidas y largas al final del día.", 2, 100, "atardecer")
d = json.load(open('canvas6.json'))
d['pages'].insert(0, {"id": "r7", "name": "Ronda 7 · Mediodía y atardecer"})
d['launch']['page'] = 'r7'
B = {"Mediodia7.dc.html": (0, 0, 920, "Cumbre · mediodía (guardado)"), "Mediodia7B.dc.html": (1360, 0, 740, "Mediodía · árbol completo (guardado)"),
     "Atardecer.dc.html": (0, 1080, 920, "Cumbre · atardecer"), "AtardecerA.dc.html": (1360, 1080, 740, "Atardecer · sin árbol"), "AtardecerB.dc.html": (1360, 1900, 740, "Atardecer · árbol completo")}
for k, (x, y, h, t) in B.items():
    d['boards'][k] = {"x": x, "y": y, "w": 1280, "h": h, "title": t, "page": "r7"}; d['order'].append(k)
d['notes']['t7'] = {"x": 0, "y": -300, "text": "Ronda 7 · Mediodía guardado (tu amanecer con horizonte azul) y atardecer anaranjado", "kind": "title1", "maxW": 2640, "page": "r7"}
json.dump(d, open('canvas7.json', 'w'), ensure_ascii=False, indent=1)

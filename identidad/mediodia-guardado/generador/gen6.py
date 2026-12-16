import json
from gen4 import c, stage_board, page
from mirador import scene
a = dict(c, scene=scene(2, "amanecer"), chip="Amanecer", greet="Buenos días, Ada",
 tagline="Mirador · amanecer",
 alt="Amanecer en el mirador: cielo índigo que pasa a durazno, el sol saliendo entre las montañas rosadas, neblina sobre el lago con reflejo dorado y el gran árbol con columpio",
 heroInk="#FFF6EC", heroSub="#FBE7D8", halo="rgba(34,38,80,0.55)", subBg="rgba(44,46,88,0.55)",
 sub="El sol sale por el paso de la cordillera: el mejor momento para empezar.",
 concept="El mismo mirador al amanecer: cielo índigo que se vuelve durazno, el sol asoma por el paso entre los picos, las cumbres se tiñen de rosa y la neblina flota sobre el lago. Luz rasante y cálida, sombras frías: invita a empezar con calma.",
 swatches=[("Alba", "#2E4F8E"), ("Lavanda", "#9A90C2"), ("Durazno", "#F2A98E"), ("Oro", "#FBD8A0"), ("Cumbre rosada", "#EBC9C2"), ("Brasa", "#C97A2E")],
 why=["Mismo paisaje y misma interfaz: solo cambian la luz y el color, así no distrae.", "El título pasa a tinta clara sobre el cielo oscuro del alba para mantener el contraste.", "El dorado del sol repite la Brasa del progreso: la mañana empuja a avanzar."])
open('project/Amanecer.dc.html', 'w').write(page(a))
stage_board("AmanecerA", "Amanecer · la colina", "0 pomodoros", "El sol asoma por el paso entre los picos y la neblina flota sobre el lago.", 0, 0, "amanecer")
stage_board("AmanecerB", "Amanecer · tu árbol", "40 pomodoros", "Luz rasante y cálida sobre el árbol completo; sombras frías de madrugada.", 2, 100, "amanecer")

from art import *
from common import *
logo = lambda n: f'''<svg width="{n}" height="{n}" viewBox="0 0 48 48" role="img" aria-label="Logo Cumbre"><rect x="3" y="3" width="42" height="42" rx="11" fill="#1E3B34"></rect><path d="M7 37 L18 19 L24 27 L31 14 L41 37 Z" fill="#F3E4C3"></path><path d="M31 14 L27.5 20 L31 18.5 L34.5 21 Z" fill="#FFFFFF"></path><path d="M18 19 L15 24 L18 23 L20.5 25 Z" fill="#FFFFFF"></path><path d="M7 37 L18 19 L20 22 L13 37 Z" fill="#C9B98F" opacity="0.6"></path><circle cx="36" cy="29" r="6.5" fill="#6F9A55"></circle><circle cx="38" cy="27" r="3" fill="#A6C77D"></circle><rect x="35" y="33" width="2.2" height="5" fill="#6E4A34"></rect></svg>'''
GR = ["#4E7A3E", "#6F9A55", "#3E6634", "#8DB06B", "#5C8746"]
def ground_front(d, seed, box, n=600):
    return grass_layer(d, "#7FA65E", "#4C7640", "gf%d" % seed, n, GR, box, seed)

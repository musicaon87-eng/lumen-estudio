"use client";

/* Bruno, el castor de Lumen (estilo kawaii). Generado desde el diseño del lienzo: siete expresiones con su pose y su animación. */

export type BrunoExpr = "feliz" | "explicando" | "pensando" | "celebrando" | "dormido" | "animo" | "sorprendido";

const CSS = "@keyframes bruno-bob{0%,100%{transform:translateY(0) scaleY(1)}50%{transform:translateY(-3px) scaleY(1.015)}}\n@keyframes bruno-blink{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(0.1)}}\n@keyframes bruno-wave{0%,100%{transform:rotate(0)}50%{transform:rotate(-16deg)}}\n@keyframes bruno-z{0%{opacity:0;transform:translate(0,0)}30%{opacity:1}100%{opacity:0;transform:translate(10px,-18px)}}\n.bruno-bob{animation:bruno-bob 2.6s ease-in-out infinite;transform-box:view-box;transform-origin:110px 232px}\n.bruno-blink{animation:bruno-blink 4.5s infinite;transform-box:fill-box;transform-origin:center}\n.bruno-wave{animation:bruno-wave 1.1s ease-in-out infinite;transform-box:fill-box;transform-origin:10% 95%}\n.bruno-z{animation:bruno-z 2.4s ease-out infinite}\n@keyframes bruno-hop{0%,100%{transform:translateY(0) scale(1,1)}35%{transform:translateY(-10px) scale(0.97,1.04)}60%{transform:translateY(0) scale(1.05,0.95)}75%{transform:translateY(0) scale(1,1)}}\n@keyframes bruno-jump{0%,100%{transform:translateY(0) scale(1.04,0.96)}40%{transform:translateY(-22px) scale(0.96,1.05)}60%{transform:translateY(-22px) scale(0.97,1.04)}}\n@keyframes bruno-sway{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}\n@keyframes bruno-breath{0%,100%{transform:scale(1,1)}50%{transform:scale(1.02,0.98)}}\n.bruno-hop{animation:bruno-hop 1.4s ease-in-out infinite;transform-box:view-box;transform-origin:110px 238px}\n.bruno-jump{animation:bruno-jump 1.1s ease-in-out infinite;transform-box:view-box;transform-origin:110px 238px}\n.bruno-sway{animation:bruno-sway 1.6s ease-in-out infinite;transform-box:view-box;transform-origin:110px 238px}\n.bruno-breath{animation:bruno-breath 3.4s ease-in-out infinite;transform-box:view-box;transform-origin:110px 238px}\n@media (prefers-reduced-motion: reduce){.bruno-bob,.bruno-blink,.bruno-wave,.bruno-z,.bruno-hop,.bruno-jump,.bruno-sway,.bruno-breath{animation:none}}";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function vals(props: any) {

const e = props.expr ?? 'feliz';
const size = props.size ?? 220;
const think = e === 'pensando';
const eyeY = think ? 96 : 100;
return {
size, sizeH: Math.round(size * 280 / 240),
label: 'Bruno, el castor, ' + e,
eyesOpen: ['feliz', 'explicando', 'pensando'].includes(e),
wink: e === 'animo',
eyesSurprised: e === 'sorprendido',
eyesHappy: e === 'celebrando',
eyesSleep: e === 'dormido',
eyeLx: think ? 90 : 87, eyeRx: think ? 136 : 133, eyeY,
hlLx: think ? 92.5 : 89.5, hlRx: think ? 138.5 : 135.5, hlY: eyeY - 2.5,
browRaised: think,
mouthW: e === 'feliz' || e === 'animo',
mouthOpen: e === 'explicando' || e === 'celebrando',
mouthO: e === 'sorprendido' || e === 'dormido',
mouthSide: think,
pawsRest: e === 'dormido',
wave: e === 'feliz',
clipboard: e === 'explicando',
armsUp: e === 'celebrando',
chin: think,
thumb: e === 'animo',
cheeksPaws: e === 'sorprendido',
anim: ({ feliz: 'bruno-hop', celebrando: 'bruno-jump', animo: 'bruno-sway', dormido: 'bruno-breath', explicando: 'bruno-bob', pensando: 'bruno-breath', sorprendido: 'bruno-hop' } as Record<string, string>)[e] ?? 'bruno-bob',
pose: ({ feliz: 'rotate(-6 110 230)', explicando: 'rotate(5 110 230)', pensando: 'rotate(-4 110 230)', celebrando: 'translate(0 -10)', dormido: 'rotate(7 110 230)', animo: 'rotate(-9 110 230)', sorprendido: 'translate(0 -4)' } as Record<string, string>)[e] ?? 'rotate(0)',
footL: ({ feliz: 'rotate(-22 84 230) translate(-4 -8)', celebrando: 'rotate(-30 84 230) translate(0 -6)', animo: 'rotate(-35 84 230) translate(-16 -6)' } as Record<string, string>)[e] ?? 'rotate(0)',
footR: ({ celebrando: 'rotate(30 136 230) translate(0 -6)', animo: 'rotate(12 136 230)' } as Record<string, string>)[e] ?? 'rotate(0)',
marks: e === 'feliz' || e === 'celebrando' || e === 'animo',
marksPath: e === 'feliz' ? 'M198 96 q8 6 6 16 M206 88 q12 10 8 26' : e === 'celebrando' ? 'M80 250 h-14 M110 254 v8 M140 250 h14' : 'M22 150 h-14 M26 166 h-16 M24 182 h-12',
bang: e === 'sorprendido',
hatTilt: e === 'dormido' ? 'rotate(-12 110 40)' : e === 'celebrando' ? 'rotate(8 110 40) translate(0 -6)' : 'rotate(0)',
};

}

export function Bruno({ expr = "feliz", size = 160, className }: { expr?: BrunoExpr; size?: number; className?: string }) {
  const v = vals({ expr, size }) as Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
  return (
    <span className={className} style={{ display: "inline-block", lineHeight: 0 }}>
      <style>{CSS}</style>
      <svg viewBox="-10 -10 240 280" width={v.size} height={v.sizeH} role="img" aria-label={v.label} style={{display: "block", overflow: "visible"}}>
<ellipse cx="110" cy="240" rx="74" ry="8" fill="#3A2A20" opacity="0.14" />
<g className={v.anim}><g transform={v.pose}><g stroke="#4A2A18" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
<g transform="rotate(-28 46 196)">
<ellipse cx="46" cy="196" rx="24" ry="38" fill="#5C3A26" />
<path d="M36 176 Q46 196 38 216 M52 172 Q60 194 54 218" fill="none" stroke="#8A6248" strokeWidth="3" />
</g>
<circle cx="54" cy="70" r="15" fill="#A8724A" />
<circle cx="166" cy="70" r="15" fill="#A8724A" />
<circle cx="54" cy="70" r="7" fill="#7A4E32" stroke="none" />
<circle cx="166" cy="70" r="7" fill="#7A4E32" stroke="none" />
<path d="M110 40 C162 40 184 84 186 134 C190 196 168 230 110 230 C52 230 30 196 34 134 C36 84 58 40 110 40 Z" fill="#A8724A" />
<path d="M110 62 C140 62 158 76 166 96" fill="none" stroke="#C08A60" strokeWidth="6" opacity="0.6" />
<ellipse cx="110" cy="182" rx="46" ry="42" fill="#E2B286" stroke="none" />
<ellipse cx="110" cy="122" rx="24" ry="16" fill="#E2B286" stroke="none" />
<ellipse cx="66" cy="120" rx="16" ry="11" fill="#F3A08A" stroke="none" opacity="0.85" />
<ellipse cx="154" cy="120" rx="16" ry="11" fill="#F3A08A" stroke="none" opacity="0.85" />
<circle cx="62" cy="186" r="2" fill="#7A4E32" stroke="none" /><circle cx="58" cy="196" r="2" fill="#7A4E32" stroke="none" /><circle cx="160" cy="190" r="2" fill="#7A4E32" stroke="none" />
{v.eyesOpen && (<>
<g className="bruno-blink" stroke="none">
<circle cx={v.eyeLx} cy={v.eyeY} r="8.6" fill="#2A1A10" />
<circle cx={v.eyeRx} cy={v.eyeY} r="8.6" fill="#2A1A10" />
<circle cx={v.hlLx} cy={v.hlY} r="3" fill="#FFFFFF" />
<circle cx={v.hlRx} cy={v.hlY} r="3" fill="#FFFFFF" />
</g>
</>)}
{v.wink && (<>
<path d="M78 102 Q87 94 96 102" fill="none" strokeWidth="4.5" />
<circle cx="133" cy="100" r="8.6" fill="#2A1A10" stroke="none" />
<circle cx="135.5" cy="97.5" r="2.6" fill="#FFFFFF" stroke="none" />
</>)}
{v.eyesSurprised && (<>
<circle cx="87" cy="98" r="11" fill="#FFFFFF" strokeWidth="4" />
<circle cx="133" cy="98" r="11" fill="#FFFFFF" strokeWidth="4" />
<circle cx="87" cy="99" r="4.5" fill="#2A1A10" stroke="none" /><circle cx="133" cy="99" r="4.5" fill="#2A1A10" stroke="none" />
</>)}
{v.eyesHappy && (<>
<path d="M78 102 Q87 90 96 102 M124 102 Q133 90 142 102" fill="none" strokeWidth="4.5" />
</>)}
{v.eyesSleep && (<>
<path d="M78 98 Q87 106 96 98 M124 98 Q133 106 142 98" fill="none" strokeWidth="4.5" />
<text className="bruno-z" x="170" y="56" stroke="none" fontFamily="Georgia, serif" fontSize="22" fontWeight="700" fill="#6E7FB8">z</text>
<text className="bruno-z" x="186" y="36" stroke="none" fontFamily="Georgia, serif" fontSize="16" fontWeight="700" fill="#6E7FB8" style={{animationDelay: "-1.2s"}}>z</text>
</>)}
{v.browRaised && (<>
<path d="M124 80 Q133 74 142 80" fill="none" strokeWidth="3.5" />
</>)}
<path d="M103 112 Q110 107 117 112 Q115 119 110 120 Q105 119 103 112 Z" fill="#2A1A10" strokeWidth="2" />
{v.mouthW && (<>
<path d="M101 124 Q105.5 130 110 124 Q114.5 130 119 124" fill="none" strokeWidth="3.5" />
<rect x="106" y="127" width="8" height="7" rx="1.5" fill="#FFFFFF" strokeWidth="2.2" />
</>)}
{v.mouthOpen && (<>
<path d="M100 123 Q110 142 120 123 Z" fill="#7A2E22" strokeWidth="3" />
<rect x="106" y="123" width="8" height="6" rx="1.5" fill="#FFFFFF" strokeWidth="2" />
</>)}
{v.mouthO && (<>
<ellipse cx="110" cy="130" rx="5.5" ry="6.5" fill="#7A2E22" strokeWidth="3" />
</>)}
{v.mouthSide && (<>
<path d="M103 127 Q111 124 118 128" fill="none" strokeWidth="3.5" />
</>)}
{v.pawsRest && (<>
<path d="M70 168 Q80 182 96 180 M150 168 Q140 182 124 180" fill="none" strokeWidth="5" />
</>)}
{v.wave && (<>
<path d="M70 168 Q80 182 96 180" fill="none" strokeWidth="5" />
<g className="bruno-wave"><path d="M158 160 Q176 140 176 116" fill="none" strokeWidth="20" /><path d="M158 160 Q176 140 176 116" fill="none" stroke="#A8724A" strokeWidth="11" /></g>
</>)}
{v.clipboard && (<>
<rect x="82" y="148" width="56" height="64" rx="5" fill="#FFFFFF" strokeWidth="4.5" />
<path d="M92 166 h36 M92 178 h36 M92 190 h24" fill="none" stroke="#B9C4D2" strokeWidth="3" />
<rect x="98" y="141" width="24" height="12" rx="3" fill="#9AA3AD" strokeWidth="3.5" />
<path d="M66 170 Q76 160 86 164 M154 170 Q144 160 134 164" fill="none" strokeWidth="5" />
<path d="M138 156 L160 126" fill="none" stroke="#F2C14E" strokeWidth="7" />
</>)}
{v.armsUp && (<>
<path d="M46 150 Q24 130 22 100 M174 150 Q196 130 198 100" fill="none" strokeWidth="20" />
<path d="M46 150 Q24 130 22 100 M174 150 Q196 130 198 100" fill="none" stroke="#A8724A" strokeWidth="11" />
<path d="M28 88 l4 9 l9 4 l-9 4 l-4 9 l-4 -9 l-9 -4 l9 -4 Z M192 80 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 Z" fill="#F2C14E" strokeWidth="2" />
<rect x="40" y="62" width="7" height="11" rx="2" fill="#E86A5A" strokeWidth="2" transform="rotate(25 43 67)" />
<rect x="174" y="52" width="7" height="11" rx="2" fill="#5DA9E8" strokeWidth="2" transform="rotate(-30 177 57)" />
</>)}
{v.chin && (<>
<path d="M70 168 Q80 182 96 180" fill="none" strokeWidth="5" />
<path d="M152 172 Q150 150 130 138" fill="none" strokeWidth="20" />
<path d="M152 172 Q150 150 130 138" fill="none" stroke="#A8724A" strokeWidth="11" />
<circle cx="174" cy="62" r="4" fill="#FFFFFF" strokeWidth="2.5" /><circle cx="186" cy="46" r="6" fill="#FFFFFF" strokeWidth="2.5" /><circle cx="200" cy="26" r="9" fill="#FFFFFF" strokeWidth="2.5" />
</>)}
{v.thumb && (<>
<path d="M70 168 Q80 182 96 180" fill="none" strokeWidth="5" />
<path d="M172 172 Q188 160 192 142" fill="none" strokeWidth="20" />
<path d="M172 172 Q188 160 192 142" fill="none" stroke="#A8724A" strokeWidth="11" />
<rect x="180" y="124" width="24" height="22" rx="9" fill="#A8724A" strokeWidth="4.5" />
<path d="M186 126 Q184 108 192 106 Q198 108 196 124" fill="#A8724A" strokeWidth="4.5" />
<path d="M184 134 h14 M184 140 h14" fill="none" strokeWidth="2.5" />
</>)}
{v.cheeksPaws && (<>
<path d="M58 164 Q52 140 60 128 M162 164 Q168 140 160 128" fill="none" strokeWidth="20" />
<path d="M58 164 Q52 140 60 128 M162 164 Q168 140 160 128" fill="none" stroke="#A8724A" strokeWidth="11" />
</>)}
<g transform={v.footL}><ellipse cx="84" cy="230" rx="18" ry="9" fill="#5C3A26" /><path d="M78 230 l-2 4 M86 231 l0 4" fill="none" stroke="#8A6248" strokeWidth="2" /></g>
<g transform={v.footR}><ellipse cx="136" cy="230" rx="18" ry="9" fill="#5C3A26" /><path d="M134 231 l0 4 M142 230 l2 4" fill="none" stroke="#8A6248" strokeWidth="2" /></g>
<g transform={v.hatTilt}>
<path d="M62 60 C62 28 84 12 110 12 C136 12 158 28 158 60 Z" fill="#FFD43B" />
<path d="M96 15 L96 58 M124 15 L124 58" fill="none" stroke="#E8B21E" strokeWidth="5" />
<path d="M80 26 Q90 18 104 16" fill="none" stroke="#FFF1A8" strokeWidth="4" />
<path d="M52 60 Q110 72 168 60 L168 67 Q110 79 52 67 Z" fill="#F7C531" />
</g>
</g>
{v.marks && (<>
<path d={v.marksPath} fill="none" stroke="#4A2A18" strokeWidth="3.5" strokeLinecap="round" opacity="0.55" />
</>)}
{v.bang && (<>
<path d="M186 30 L182 62" stroke="#E8743B" strokeWidth="7" strokeLinecap="round" /><circle cx="180" cy="76" r="4.5" fill="#E8743B" />
</>)}
</g>
</g>
</svg>
    </span>
  );
}

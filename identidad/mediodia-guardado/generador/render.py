import sys, mirador
from art import W, H
stage = int(sys.argv[1]) if len(sys.argv) > 1 else 2
tod = sys.argv[3] if len(sys.argv) > 3 else "mediodia"
out = sys.argv[2] if len(sys.argv) > 2 else f"/tmp/claude-0/s/023274829416/scratchpad/r{stage}.html"
svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><style>{mirador.CSS} *{{animation:none!important}}</style>{mirador.scene(stage, tod, len(sys.argv) > 4)}</svg>'
open(out, "w").write(f'<html><body style="margin:0">{svg}</body></html>')

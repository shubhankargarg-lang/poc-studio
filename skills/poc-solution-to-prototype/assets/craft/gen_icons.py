# Regenerate icons.js after editing ic_map.py:
#   npm i lucide-static && python3 gen_icons.py node_modules/lucide-static
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(HERE, "ic_map.py")).read())
# The AI logo: Material's AI names all map to the four-point star (never a robot glyph)
M["auto_awesome"] = "sparkle"; M["magic_button"] = "sparkle"; M["smart_toy"] = "sparkle"
D = os.path.join(sys.argv[1] if len(sys.argv) > 1 else "node_modules/lucide-static", "icons")
bad = [(k, v) for k, v in M.items() if not os.path.exists(os.path.join(D, v + ".svg"))]
assert not bad, bad
out = {k: re.sub(r"\s+", " ", re.search(r"<svg[^>]*>(.*)</svg>", open(os.path.join(D, v + ".svg")).read(), re.S).group(1)).strip()
       for k, v in M.items()}
C = os.path.join(HERE, "icons.js")
s = open(C).read()
s = re.sub(r"var L=\{.*?\};", lambda m: "var L=" + json.dumps(out, separators=(",", ":")) + ";", s, count=1, flags=re.S)
open(C, "w").write(s)
print(len(out), "icons")

# Gera arquivo único (imagens, fontes e scripts embutidos) a partir de aula.html.
import re, base64, json, pathlib
D = pathlib.Path(__file__).resolve().parent; A = D.parent / "assets"
b64 = lambda p: base64.b64encode(p.read_bytes()).decode()
s = (D / "aula.html").read_text()
s = re.sub(r'url\(\.\./assets/fonts/([^)]+)\)', lambda m: f"url(data:font/woff2;base64,{b64(A/'fonts'/m.group(1))})", s)
def js(m):
    src = m.group(1).split("?")[0]; p = (D / src).resolve()
    return "<script>" + p.read_text() + "</script>"
s = re.sub(r'<script src="([^"]+)"></script>', js, s)
mapa = {f"img/{f.name}": "data:image/webp;base64," + b64(f) for f in (D / "img").glob("*.webp")}
shim = "<script>const __IMG=" + json.dumps(mapa) + ";const __u=p=>__IMG[p]||p;</script>"
s = s.replace("<body>", "<body>" + shim, 1)
n0 = s.count("img/$")
s = re.sub(r'src="(img/[^"]*\$\{[^"]+)"', lambda m: 'src="${__u(`' + m.group(1) + '`)}"', s)
s = s.replace("`url(img/b${c.n}.webp)`", "`url(${__u(`img/b${c.n}.webp`)})`")
print("trocas:", n0, "restantes sem __u:", len(re.findall(r'[^`]img/\$\{', s)))
out = pathlib.Path.home() / "Desktop/Biosseguranca - vista o profissional (offline).html"
out.write_text(s); print(out, round(len(s) / 1e6, 1), "MB")

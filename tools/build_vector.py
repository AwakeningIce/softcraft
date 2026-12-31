"""把页面用到的字形轮廓烘成 SVG path 数据，供 vector-text.js 跨设备一致渲染。

运行：python tools/build_vector.py
字体来源：assets/fonts（OFL）与系统 Noto Sans SC（OFL）。
"""
import json
import re
from io import BytesIO
from pathlib import Path

import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "vector" / "glyphs.js"

FONTS = {
    "display900": (ROOT / "assets/fonts/Archivo.woff2", {"wght": 900}),
    "serif400": (ROOT / "assets/fonts/InstrumentSerifItalic.woff2", None),
    "sans400": (ROOT / "assets/fonts/Inter.woff2", {"wght": 400}),
    "sans600": (ROOT / "assets/fonts/Inter.woff2", {"wght": 600}),
    "mono400": (ROOT / "assets/fonts/GeistMono.woff2", {"wght": 400}),
    "mono600": (ROOT / "assets/fonts/GeistMono.woff2", {"wght": 600}),
    "cn400": (Path("C:/Windows/Fonts/NotoSansSC-VF.ttf"), {"wght": 400}),
}


def collect_chars():
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    js = (ROOT / "projects.js").read_text(encoding="utf-8")
    styles = (ROOT / "styles.css").read_text(encoding="utf-8")
    # 页面静态文本 + 内联脚本/项目数据里的字符串字面量 + CSS content 文案
    inline = re.search(r"<script>([\s\S]*?)</script>", html)
    text = re.sub(r"<script[\s\S]*?</script>", "", html)
    text = re.sub(r"<[^>]+>", " ", text)
    text += " " + " ".join(re.findall(r'"([^"\\]*)"', js))
    if inline:
        text += " " + " ".join(re.findall(r'"([^"\\]*)"', inline.group(1)))
        text += " " + " ".join(re.findall(r"'([^'\\]*)'", inline.group(1)))
    text += " " + " ".join(re.findall(r'content:\s*"([^"]*)"', styles))
    chars = sorted(set(c for c in text if not c.isspace() and ord(c) >= 32))
    pairs = sorted({
        a + b for a, b in zip(text, text[1:])
        if not a.isspace() and not b.isspace() and ord(a) < 128 and ord(b) < 128
    })
    return chars, pairs


def load_font(path, axes):
    f = TTFont(path) if axes is None else instantiateVariableFont(TTFont(path), axes, inplace=False)
    f.flavor = None  # 解压 woff2 为 TTF 供 HarfBuzz 读取
    buf = BytesIO()
    f.save(buf)
    face = hb.Face(buf.getvalue())
    font = hb.Font(face)
    upem = f["head"].unitsPerEm
    font.scale = (upem, upem)
    return f, font, upem, f["hhea"].ascent, f["hhea"].descent


def glyph_info(font, char):
    buf = hb.Buffer()
    buf.add_str(char)
    buf.guess_segment_properties()
    hb.shape(font, buf)
    infos, positions = buf.glyph_infos, buf.glyph_positions
    if not infos or infos[0].codepoint == 0:
        return None
    return infos[0].codepoint, positions[0].x_advance


def main():
    chars, pairs = collect_chars()
    data = {}
    for name, (path, axes) in FONTS.items():
        tt, hbf, upem, asc, desc = load_font(path, axes)
        cmap = tt.getBestCmap()
        gs = tt.getGlyphSet()
        gmap = {}
        glyphs = {}
        for ch in chars:
            info = glyph_info(hbf, ch)
            if info is None or ord(ch) not in cmap:
                continue
            gid, advance = info
            gname = tt.getGlyphName(gid)
            pen = SVGPathPen(gs, ntos=lambda v: str(int(round(v))))
            gs[gname].draw(pen)
            d = pen.getCommands()
            if d:
                glyphs[ch] = [int(advance), d]
                gmap[ch] = gid
        kern = {}
        for pair in pairs:
            if pair[0] not in gmap or pair[1] not in gmap:
                continue
            buf = hb.Buffer()
            buf.add_str(pair)
            buf.guess_segment_properties()
            hb.shape(hbf, buf)
            pos = buf.glyph_positions
            if len(pos) == 2:
                delta = pos[0].x_advance - glyphs[pair[0]][0]
                if delta:
                    kern[pair] = int(delta)
        entry = {"u": upem, "a": asc, "d": desc, "g": glyphs}
        if kern:
            entry["k"] = kern
        data[name] = entry
        print(f"{name}: {len(glyphs)} glyphs, {len(kern)} kern pairs, {sum(len(v[1]) for v in glyphs.values())} path bytes")
    out = "window.VECTOR_GLYPHS=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n"
    OUT.write_text(out, encoding="utf-8")
    print("wrote", OUT, len(out.encode("utf-8")), "bytes")


if __name__ == "__main__":
    main()

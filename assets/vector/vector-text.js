/* 把页面文字按字符替换为预烘的 SVG 矢量轮廓，保证跨设备显示一致。
   原始文字保留在隐藏的 .vg-sr 中，供读屏与检索使用。 */
(function () {
  const DATA = window.VECTOR_GLYPHS;
  if (!DATA) return;
  const SVG_NS = "http://www.w3.org/2000/svg";
  const CJK = /[\u2E80-\u9FFF\uF900-\uFAFF\u3000-\u303F\uFF00-\uFFEF]/;
  const SKIP = new Set(["SCRIPT", "STYLE", "SVG", "NOSCRIPT", "TEMPLATE"]);
  let observer = null;
  let busy = false;

  function latinFamily(cs) {
    const fam = cs.fontFamily || "";
    const bold = (parseInt(cs.fontWeight, 10) || 400) >= 600;
    if (/Archivo/.test(fam)) return "display900";
    if (/Instrument Serif/.test(fam)) return "serif400";
    if (/Geist Mono/.test(fam)) return bold ? "mono600" : "mono400";
    return bold ? "sans600" : "sans400";
  }

  function makeGlyph(ch, fam) {
    const e = DATA[fam];
    if (!e) return null;
    const g = e.g[ch];
    if (!g) return null;
    const adv = g[0];
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("class", "vg");
    svg.setAttribute("viewBox", `0 ${-e.a} ${adv} ${e.a - e.d}`);
    svg.setAttribute("aria-hidden", "true");
    svg.style.width = (adv / e.u).toFixed(5) + "em";
    svg.style.height = ((e.a - e.d) / e.u).toFixed(5) + "em";
    svg.style.verticalAlign = (e.d / e.u).toFixed(5) + "em";
    const p = document.createElementNS(SVG_NS, "path");
    p.setAttribute("d", g[1]);
    p.setAttribute("transform", "scale(1,-1)");
    svg.appendChild(p);
    return { svg, adv, fam, u: e.u, k: e.k };
  }

  function renderText(text, cs) {
    const frag = document.createDocumentFragment();
    const sr = document.createElement("span");
    sr.className = "vg-sr";
    sr.textContent = text;
    frag.appendChild(sr);

    let word = null;
    let prev = null;
    let wordFamily = "";
    for (const ch of text) {
      if (ch === " " || ch === "\t" || ch === "\n") {
        word = null;
        prev = null;
        frag.appendChild(document.createTextNode(ch));
        continue;
      }
      const fam = CJK.test(ch) ? "cn400" : latinFamily(cs);
      const item = makeGlyph(ch, fam);
      if (!item) {
        word = null;
        prev = null;
        frag.appendChild(document.createTextNode(ch));
        continue;
      }
      if (prev && prev.fam === fam && prev.k && prev.k[prev.ch + ch]) {
        item.svg.style.marginLeft = (prev.k[prev.ch + ch] / item.u).toFixed(5) + "em";
      }
      // 拉丁单词不拆行，中文逐字自然换行
      const inWord = !CJK.test(ch) && fam !== "cn400";
      if (inWord && (!word || wordFamily !== fam)) {
        word = document.createElement("span");
        word.className = "vg-word";
        wordFamily = fam;
        frag.appendChild(word);
      } else if (!inWord) {
        word = null;
      }
      (word || frag).appendChild(item.svg);
      prev = { fam, ch, k: item.k, u: item.u };
    }
    return frag;
  }

  function process(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const p = node.parentElement;
        if (!p || SKIP.has(p.tagName) || p.closest(".vg-run")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      const parent = node.parentElement;
      if (!parent || !parent.isConnected) continue;
      const cs = getComputedStyle(parent);
      const frag = renderText(node.nodeValue, cs);
      const run = document.createElement("span");
      run.className = "vg-run";
      run.appendChild(frag);
      node.parentNode.replaceChild(run, node);
    }
  }

  function run() {
    if (busy) return;
    busy = true;
    if (observer) observer.disconnect();
    try {
      process(document.body);
    } finally {
      busy = false;
      if (observer) observer.observe(document.body, { childList: true, subtree: true });
      window.dispatchEvent(new Event("resize"));
    }
  }

  run();
  observer = new MutationObserver(() => run());
  observer.observe(document.body, { childList: true, subtree: true });
})();

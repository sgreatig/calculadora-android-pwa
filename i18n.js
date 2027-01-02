let lang = "es";
const txt = {
  es: {
    btn: "EN",
    tabs: ["Científica", "Booleana", "Bases", "? Guía"],
    si: "Prefijos SI:",
    eval: "Evaluar (=)",
    clear: "Limpiar",
    calc: "Calcular / Convertir (=)",
    v1: "Valor 1:",
    v2: "Valor 2 (0 para solo convertir):",
    bPh: "Ej. (A'BC) or (CD)",
    bOut: "SALIDA ACTUAL: -",
    bEq: "<div><strong>Ecuación Reducida:</strong> -</div><div><strong>Equiv. De Morgan:</strong> -</div>",
    bTab: "Tabla de verdad aquí...",
    histHint: "Toca para cargar:",
    histClear: "Limpiar",
    demos: ["Probar R→P(3,4)", "Probar (A'BC) or (CD)", "Probar HEX FF"],
    guide: `<h3>1. Científica, Fracciones e Ingeniería</h3><p>• <strong>Fracciones Exactas (a/b) y S⇄D:</strong> Opera fracciones exactas (<code>1⌟2 + 1⌟3 = 5/6</code>). Pulsa <code>S⇄D</code> para alternar entre fracción impropia, mixta, decimal o <strong>factorización en primos</strong> de un entero (ej. <code>360 → 2³ × 3² × 5</code>).</p><p>• <strong>DEG / RAD y Prefijos SI:</strong> Alterna grados/radianes; escala unidades (<code>10k × 2m = 20</code>) o usa <code>EXP</code> (<code>×10^</code>).</p><p>• <strong>Potencias, Raíces y Combinatoria:</strong> <code>x²</code>, <code>1/x</code>, <code>|x|</code>, <code>eˣ</code>, <code>10ˣ</code>, <code>√(81)</code>, <code>∛(27)</code>, <code>4ˣ√16</code>, <code>5!</code>, combinaciones (<code>5nCr2 = 10</code>), permutaciones (<code>5nPr2 = 20</code>) y constantes <code>π</code>, <code>e</code>, <code>ANS</code>.</p><p>• <strong>Porcentaje y Módulo (%):</strong> Tras un número solo (<code>50%</code> o <code>200×15%</code>) calcula porcentaje; entre dos números (<code>17%5</code>) calcula residuo entero (<code>2</code>).</p><p>• <strong>Fasores e Historial (🕒):</strong> Usa <code>R→P(3,4)</code> o <code>P→R(5,53.13)</code> con coma <code>,</code> y toca el historial arriba para reutilizar cálculos.</p><h3>2. Álgebra Booleana</h3><p>• Usa <code>'</code> para negar (<code>A'</code> = NOT A) y variables <code>A, B, C, D</code>. Genera salida puntual, ecuación reducida (<strong>Quine-McCluskey</strong>), equivalencia <strong>De Morgan</strong> y tabla de verdad.</p><h3>3. Bases &amp; Bits</h3><p>• Usa el teclado integrado (habilitado dinámicamente según <code>DEC/BIN/HEX/OCT</code>); opera <code>+ - × ÷</code> o corrimiento de bits (<code>&lt;&lt;</code>, <code>&gt;&gt;</code>). Al calcular, el resultado decimal se envía automáticamente a la pantalla <strong>Científica</strong> para seguir operando.</p><p class="author"><span style="color:#f9e2af;">Desarrollado por:</span> <strong id="author-secret" style="color:#ffffff; cursor:pointer; user-select:none;">Ing. Sinuhé de Jesús García Reátiga</strong><br><a href="https://hadasapps.com" target="_blank" rel="noopener" style="color:#a6e3a1;">HADASA — Hub for Agile Data &amp; Software Applications</a></p><div id="easter-egg-box" class="hidden" style="margin-top:8px; padding:10px 12px; background:#1e1e2e; border:1px dashed #ffe135; border-radius:8px; color:#f9e2af; font-size:0.82rem; line-height:1.4;">🎓 <strong>Secre-Tip HADASA:</strong> ¿El profe pasó a ver tu ejercicio en clase? Toca el botón <strong>📄</strong> de arriba a la derecha para pasar al instante a tu <em>Formulario Rápido de Ingeniería</em> y vuelve con <strong>✕</strong> sin perder tus operaciones.</div>`
  },
  en: {
    btn: "ES",
    tabs: ["Scientific", "Boolean", "Bases", "? Guide"],
    si: "SI Prefixes:",
    eval: "Evaluate (=)",
    clear: "Clear",
    calc: "Calculate / Convert (=)",
    v1: "Value 1:",
    v2: "Value 2 (0 to convert only):",
    bPh: "Ex. (A'BC) or (CD)",
    bOut: "CURRENT OUTPUT: -",
    bEq: "<div><strong>Simplified Eq.:</strong> -</div><div><strong>De Morgan Equiv.:</strong> -</div>",
    bTab: "Truth table here...",
    histHint: "Tap to load:",
    histClear: "Clear",
    demos: ["Try R→P(3,4)", "Try (A'BC) or (CD)", "Try HEX FF"],
    guide: `<h3>1. Scientific, Fractions &amp; Engineering</h3><p>• <strong>Exact Fractions (a/b) &amp; S⇄D:</strong> Compute exact fractions (<code>1⌟2 + 1⌟3 = 5/6</code>). Tap <code>S⇄D</code> to toggle improper, mixed, decimal, or <strong>prime factorization</strong> of an integer (e.g. <code>360 → 2³ × 3² × 5</code>).</p><p>• <strong>DEG / RAD &amp; SI Prefixes:</strong> Switch degrees/radians; scale units (<code>10k × 2m = 20</code>) or use <code>EXP</code> (<code>×10^</code>).</p><p>• <strong>Powers, Roots &amp; Combinatorics:</strong> <code>x²</code>, <code>1/x</code>, <code>|x|</code>, <code>eˣ</code>, <code>10ˣ</code>, <code>√(81)</code>, <code>∛(27)</code>, <code>4ˣ√16</code>, <code>5!</code>, combinations (<code>5nCr2 = 10</code>), permutations (<code>5nPr2 = 20</code>), and constants <code>π</code>, <code>e</code>, <code>ANS</code>.</p><p>• <strong>Percent &amp; Modulo (%):</strong> After a single number (<code>50%</code> or <code>200×15%</code>) computes percentage; between two numbers (<code>17%5</code>) computes integer remainder (<code>2</code>).</p><p>• <strong>Phasors &amp; History (🕒):</strong> Use <code>R→P(3,4)</code> or <code>P→R(5,53.13)</code> with comma <code>,</code> and tap the top history bar to reuse calculations.</p><h3>2. Boolean Algebra</h3><p>• Use <code>'</code> to negate (<code>A'</code> = NOT A) with variables <code>A, B, C, D</code>. Outputs punctual result, simplified equation (<strong>Quine-McCluskey</strong>), <strong>De Morgan</strong> equivalent, and truth table.</p><h3>3. Bases &amp; Bit Shifts</h3><p>• Use the built-in keypad (dynamically enabled for <code>DEC/BIN/HEX/OCT</code>); compute <code>+ - × ÷</code> or bit shifts (<code>&lt;&lt;</code>, <code>&gt;&gt;</code>). Upon calculating, the decimal result automatically syncs to the <strong>Scientific</strong> screen for further operations.</p><p class="author"><span style="color:#f9e2af;">Developed by:</span> <strong id="author-secret" style="color:#ffffff; cursor:pointer; user-select:none;">Eng. Sinuhé de Jesús García Reátiga</strong><br><a href="https://hadasapps.com" target="_blank" rel="noopener" style="color:#a6e3a1;">HADASA — Hub for Agile Data &amp; Software Applications</a></p><div id="easter-egg-box" class="hidden" style="margin-top:8px; padding:10px 12px; background:#1e1e2e; border:1px dashed #ffe135; border-radius:8px; color:#f9e2af; font-size:0.82rem; line-height:1.4;">🎓 <strong>HADASA Pro-Tip:</strong> Need to check formulas quickly during class exercises? Tap the <strong>📄</strong> icon at the top right to switch instantly to your <em>Engineering Formula Sheet</em>, and tap <strong>✕</strong> to return without losing your work.</div>`
  }
};

document.getElementById("btn-lang")?.addEventListener("click", () => {
  lang = lang === "es" ? "en" : "es";
  const t = txt[lang];
  document.getElementById("btn-lang").textContent = t.btn;
  document.querySelectorAll(".tab-btn").forEach((b, i) => b.textContent = t.tabs[i]);
  document.querySelector(".label-si").textContent = t.si;
  document.getElementById("btn-eval-bool").textContent = t.eval;
  document.getElementById("btn-bases-clear").textContent = t.clear;
  document.getElementById("btn-bases-calc").textContent = t.calc;
  document.getElementById("input-booleana").placeholder = t.bPh;
  if (document.getElementById("salida-booleana").textContent.endsWith("-")) {
    document.getElementById("salida-booleana").textContent = t.bOut;
    document.getElementById("ecuaciones-booleana").innerHTML = t.bEq;
    document.getElementById("tabla-verdad").textContent = t.bTab;
  }
  const lbls = document.querySelectorAll(".base-group label");
  if (lbls.length >= 2) {
    lbls[0].textContent = t.v1;
    lbls[1].textContent = t.v2;
  }
  document.querySelectorAll(".hist-drawer-top span").forEach(s => s.textContent = t.histHint);
  document.querySelectorAll(".btn-hist-clear").forEach(b => b.textContent = t.histClear);
  if (typeof refrescarHistorialUI === "function") {
    ["sci", "bool", "base"].forEach(tipo => refrescarHistorialUI(tipo));
  }
  document.querySelectorAll(".demo-buttons button").forEach((b, i) => b.textContent = t.demos[i]);
  document.querySelector(".guide-text").innerHTML = t.guide;

  const h1 = document.getElementById("app-title");
  if (h1) {
    const fullHtml = lang === "en"
      ? 'Calc HADASA <span style="color:#4ade80; font-weight:700;">— Engineering &amp; Logic</span>'
      : 'Calc HADASA <span style="color:#4ade80; font-weight:700;">— Ingeniería &amp; Lógica</span>';
    h1.dataset.fullHtml = fullHtml;
    if (document.body.classList.contains("modo-basico")) {
      h1.innerHTML = '<span style="color:#4ade80; font-weight:700;">Calc HADASA</span>';
    } else {
      h1.innerHTML = fullHtml;
    }
  }

});

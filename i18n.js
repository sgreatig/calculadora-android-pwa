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
    guide: `<h3>1. Científica e Ingeniería</h3><p>• <strong>DEG / RAD:</strong> Alterna grados y radianes.</p><p>• <strong>Prefijos SI y EXP:</strong> Escala valores (<code>10k × 2m = 20</code>) o usa <code>EXP</code> (<code>×10^</code>).</p><p>• <strong>Potencias, Raíces y Factorial:</strong> <code>x²</code>, <code>1/x</code>, <code>eˣ</code>, <code>10ˣ</code>, <code>√(81)</code>, <code>∛(27)</code>, <code>4ˣ√16</code>, <code>5!</code> y constantes <code>π</code>, <code>e</code>, <code>ANS</code>.</p><p>• <strong>Porcentaje y Módulo (%):</strong> Tras un número solo (<code>50%</code> o <code>200×15%</code>) calcula porcentaje; entre dos números (<code>17%5</code>) calcula el módulo o residuo entero (<code>2</code>).</p><p>• <strong>Fasores e Historial (🕒):</strong> <code>R→P(3,4)</code> o <code>P→R(5,53.13)</code> convierten coordenadas; toca el historial arriba para recargar cálculos.</p><h3>2. Álgebra Booleana</h3><p>• Usa <code>'</code> para negar (<code>A'</code>) con <code>A, B, C, D</code>. Reduce con <strong>Quine-McCluskey</strong> y <strong>De Morgan</strong>.</p><h3>3. Bases &amp; Bits Dinámicos</h3><p>• Al cambiar <code>DEC/BIN/HEX/OCT</code> convierte automáticamente el número en pantalla; opera <code>+ - × ÷</code> o corrimiento de bits (<code>&lt;&lt;</code>, <code>&gt;&gt;</code>) entre distintas bases.</p><p class="author">Desarrollado por: Ing. Sinuhé de Jesús García Reátiga<br><a href="https://hadasapps.com" target="_blank" rel="noopener">HADASA — Hub for Agile Data &amp; Software Applications</a></p>`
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
    guide: `<h3>1. Scientific &amp; Engineering</h3><p>• <strong>DEG / RAD:</strong> Switch degrees and radians.</p><p>• <strong>SI Prefixes &amp; EXP:</strong> Scale units (<code>10k × 2m = 20</code>) or use <code>EXP</code> (<code>×10^</code>).</p><p>• <strong>Powers, Roots &amp; Factorial:</strong> <code>x²</code>, <code>1/x</code>, <code>eˣ</code>, <code>10ˣ</code>, <code>√(81)</code>, <code>∛(27)</code>, <code>4ˣ√16</code>, <code>5!</code> and constants <code>π</code>, <code>e</code>, <code>ANS</code>.</p><p>• <strong>Percent &amp; Modulo (%):</strong> After a single number (<code>50%</code> or <code>200×15%</code>) computes percentage; between two numbers (<code>17%5</code>) computes integer modulo/remainder (<code>2</code>).</p><p>• <strong>Phasors &amp; History (🕒):</strong> <code>R→P(3,4)</code> or <code>P→R(5,53.13)</code> convert coordinates; tap the top history bar to reload previous calculations.</p><h3>2. Boolean Algebra</h3><p>• Use <code>'</code> to negate (<code>A'</code>) with <code>A, B, C, D</code>. Simplifies via <strong>Quine-McCluskey</strong> &amp; <strong>De Morgan</strong>.</p><h3>3. Dynamic Bases &amp; Bit Shifts</h3><p>• Switching <code>DEC/BIN/HEX/OCT</code> converts the input value on the fly; compute <code>+ - × ÷</code> or bit shifts (<code>&lt;&lt;</code>, <code>&gt;&gt;</code>) across bases.</p><p class="author">Developed by: Eng. Sinuhé de Jesús García Reátiga<br><a href="https://hadasapps.com" target="_blank" rel="noopener">HADASA — Hub for Agile Data &amp; Software Applications</a></p>`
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
});

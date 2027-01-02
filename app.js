// ================= NAVEGACIÓN POR PESTAÑAS =================
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

// ================= 1. CIENTÍFICA E INGENIERÍA =================
let expresion = "";
let esResultado = false;
let modoRadianes = false;
let ultimoAns = "0";
let ultimoEstadoSD = null; // { frac, paso }

const pantalla = document.getElementById("pantalla-cientifica");
const exprBasicaEl = document.getElementById("expr-basica");

const previewBasica = document.getElementById("preview-basica");
function actualizarPreviewBasica() {
  if (!previewBasica) return;
  const limpio = expresion.trim();
  if (!limpio || esResultado || limpio.startsWith("Error")) {
    previewBasica.textContent = "";
    return;
  }
  // Solo previsualizar si hay al menos un operador aritmetico
  if (!/[+\-×÷%]/.test(limpio.replace(/^-/, ""))) {
    previewBasica.textContent = "";
    return;
  }
  const res = evaluarCientifica(limpio);
  if (!res.startsWith("Error")) {
    previewBasica.textContent = `= ${res}`;
  } else {
    previewBasica.textContent = "";
  }
}

const btnModo = document.getElementById("btn-modo-angular");
const btnSD = document.getElementById("btn-sd");

btnModo.addEventListener("click", () => {
  modoRadianes = !modoRadianes;
  btnModo.textContent = modoRadianes ? "Modo: RAD" : "Modo: DEG";
  btnModo.className = modoRadianes ? "btn-mode rad" : "btn-mode deg";
});

// --- Utilidades de Fracciones Exactas (Algoritmo de Euclides) ---
function mcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a || 1;
}

class Frac {
  constructor(num, den = 1) {
    if (den === 0) throw new Error("División por cero");
    if (den < 0) { num = -num; den = -den; }
    const g = mcd(num, den);
    this.num = num / g;
    this.den = den / g;
  }
  add(o) { return new Frac(this.num * o.den + o.num * this.den, this.den * o.den); }
  sub(o) { return new Frac(this.num * o.den - o.num * this.den, this.den * o.den); }
  mul(o) { return new Frac(this.num * o.num, this.den * o.den); }
  div(o) { return new Frac(this.num * o.den, this.den * o.num); }
  pow(o) {
    if (o.den !== 1) return null;
    const exp = o.num;
    if (exp === 0) return new Frac(1, 1);
    if (exp > 0) return new Frac(Math.pow(this.num, exp), Math.pow(this.den, exp));
    return new Frac(Math.pow(this.den, -exp), Math.pow(this.num, -exp));
  }
  toString() {
    return this.den === 1 ? String(this.num) : `${this.num}/${this.den}`;
  }
  toMixed() {
    if (this.den === 1 || Math.abs(this.num) <= this.den) return this.toString();
    const entero = Math.trunc(this.num / this.den);
    const resto = Math.abs(this.num % this.den);
    return `${entero} ${resto}/${this.den}`;
  }
  toDecimal() {
    return String(Number((this.num / this.den).toFixed(8)));
  }
}

function decimalAFraccion(x, maxDen = 1000000) {
  if (!Number.isFinite(x)) return null;
  if (Number.isInteger(x)) return new Frac(x, 1);
  if (Math.abs(x) < 1e-7 || Math.abs(x) > 1e12) return null;
  const signo = x < 0 ? -1 : 1;
  x = Math.abs(x);
  let h1 = 1, h2 = 0, k1 = 0, k2 = 1;
  let b = x;
  do {
    const a = Math.floor(b);
    let aux = h1; h1 = a * h1 + h2; h2 = aux;
    aux = k1; k1 = a * k1 + k2; k2 = aux;
    if (Math.abs(x - h1 / k1) < 1e-9) break;
    b = 1 / (b - a);
  } while (k1 <= maxDen && Number.isFinite(b));
  if (k1 > maxDen) return null;
  return new Frac(signo * h1, k1);
}

function parsearTextoAFraccion(txt) {
  const s = txt.trim();
  // Mixta: "2 1/72"
  const mMix = s.match(/^(-?\d+)\s+(\d+)\/(\d+)$/);
  if (mMix) {
    const ent = Number(mMix[1]), num = Number(mMix[2]), den = Number(mMix[3]);
    if (den === 0) return null;
    const signo = ent < 0 ? -1 : 1;
    return new Frac(signo * (Math.abs(ent) * den + num), den);
  }
  // Simple: "145/72" o "9⌟8"
  const mFrac = s.match(/^(-?\d+)\s*[/⌟]\s*(\d+)$/);
  if (mFrac) {
    const num = Number(mFrac[1]), den = Number(mFrac[2]);
    if (den === 0) return null;
    return new Frac(num, den);
  }
  // Decimal: "2.01388889"
  const num = Number(s);
  if (!Number.isNaN(num) && Number.isFinite(num)) {
    return decimalAFraccion(num);
  }
  return null;
}

if (btnSD) {
  btnSD.addEventListener("click", () => {
    const limpio = expresion.trim();
    if (!limpio || limpio.startsWith("Error")) return;

    if (!ultimoEstadoSD) {
      const numEnt = Number(limpio);
      if (Number.isInteger(numEnt) && Math.abs(numEnt) >= 4 && Math.abs(numEnt) <= 1e12) {
        const factStr = factorizarPrimos(numEnt);
        if (factStr) {
          const signo = numEnt < 0 ? "-" : "";
          expresion = `${signo}${factStr}`;
          esResultado = true;
          pantalla.value = expresion;
          return;
        }
      }
      const f = parsearTextoAFraccion(limpio);
      if (!f || f.den === 1) return;
      const esDecimalActual = !limpio.includes("/") && !limpio.includes("⌟");
      ultimoEstadoSD = { frac: f, paso: esDecimalActual ? 2 : 0 };
    }

    const f = ultimoEstadoSD.frac;
    const tieneMixta = Math.abs(f.num) > f.den && f.den > 1;
    if (ultimoEstadoSD.paso === 0) {
      expresion = tieneMixta ? f.toMixed() : f.toDecimal();
      ultimoEstadoSD.paso = tieneMixta ? 1 : 2;
    } else if (ultimoEstadoSD.paso === 1) {
      expresion = f.toDecimal();
      ultimoEstadoSD.paso = 2;
    } else {
      expresion = f.toString();
      ultimoEstadoSD.paso = 0;
    }
    esResultado = true;
    pantalla.value = expresion;
    actualizarPreviewBasica();
  });
}

function evaluarFraccionExacta(exprRaw) {
  if (exprRaw.includes("×10^") || exprRaw.includes("*10^")) return null;
  let s = exprRaw.trim()
    .replace(/(\d+)\s*⌟\s*(\d+)/g, "($1/$2)")
    .replace(/\bANS\b/g, `(${ultimoAns})`)
    .replace(/×10\^(-?\d+)/g, (_, p) => `*(10^(${p}))`)
    .replace(/×/g, "*")
    .replace(/÷/g, "/");

  if (!/^[0-9.\s+\-*/^()]+$/.test(s)) return null;

  const tokens = [];
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) { i++; continue; }
    if (/[0-9.]/.test(ch)) {
      let numStr = "";
      while (i < s.length && /[0-9.]/.test(s[i])) numStr += s[i++];
      const val = Number(numStr);
      if (Number.isNaN(val)) throw new Error("Número inválido");
      const decPart = numStr.split(".")[1];
      if (!decPart) {
        tokens.push({ type: "num", val: new Frac(val, 1) });
      } else {
        const scale = Math.pow(10, decPart.length);
        tokens.push({ type: "num", val: new Frac(Math.round(val * scale), scale) });
      }
      continue;
    }
    if ("+-*/^()".includes(ch)) {
      tokens.push({ type: "op", val: ch });
      i++;
      continue;
    }
    return null;
  }

  let pos = 0;
  function parseExpr() {
    let left = parseTerm();
    while (pos < tokens.length && (tokens[pos].val === "+" || tokens[pos].val === "-")) {
      const op = tokens[pos++].val;
      const right = parseTerm();
      if (!left || !right) return null;
      left = op === "+" ? left.add(right) : left.sub(right);
    }
    return left;
  }
  function parseTerm() {
    let left = parsePow();
    while (pos < tokens.length && (tokens[pos].val === "*" || tokens[pos].val === "/")) {
      const op = tokens[pos++].val;
      const right = parsePow();
      if (!left || !right) return null;
      left = op === "*" ? left.mul(right) : left.div(right);
    }
    return left;
  }
  function parsePow() {
    let base = parseUnary();
    if (pos < tokens.length && tokens[pos].val === "^") {
      pos++;
      const exp = parsePow();
      if (!base || !exp) return null;
      return base.pow(exp);
    }
    return base;
  }
  function parseUnary() {
    if (pos < tokens.length && tokens[pos].val === "-") {
      pos++;
      const v = parseUnary();
      return v ? new Frac(-v.num, v.den) : null;
    }
    if (pos < tokens.length && tokens[pos].val === "+") {
      pos++;
      return parseUnary();
    }
    return parseAtom();
  }
  function parseAtom() {
    if (pos >= tokens.length) return null;
    const tok = tokens[pos++];
    if (tok.type === "num") return tok.val;
    if (tok.val === "(") {
      const inside = parseExpr();
      if (!inside || pos >= tokens.length || tokens[pos++].val !== ")") return null;
      return inside;
    }
    return null;
  }

  const res = parseExpr();
  if (!res || pos !== tokens.length) return null;
  return res;
}

function factorial(n) {
  if (n < 0 || !Number.isInteger(n)) throw new Error("Factorial requiere entero >= 0");
  if (n > 170) throw new Error("Desbordamiento");
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

function nCr(n, r) {
  if (!Number.isInteger(n) || !Number.isInteger(r) || n < 0 || r < 0 || r > n) throw new Error("nCr inválido");
  r = Math.min(r, n - r);
  let res = 1;
  for (let i = 1; i <= r; i++) res = (res * (n - i + 1)) / i;
  return Math.round(res);
}

function nPr(n, r) {
  if (!Number.isInteger(n) || !Number.isInteger(r) || n < 0 || r < 0 || r > n) throw new Error("nPr inválido");
  let res = 1;
  for (let i = 0; i < r; i++) res *= (n - i);
  return res;
}

function factorizarPrimos(n) {
  n = Math.abs(Math.trunc(n));
  if (n < 2) return null;
  const sup = {"0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹"};
  const aSup = k => String(k).split("").map(c => sup[c]).join("");
  const partes = [];
  let d = 2, temp = n;
  while (d * d <= temp) {
    let cnt = 0;
    while (temp % d === 0) { temp /= d; cnt++; }
    if (cnt > 0) partes.push(cnt > 1 ? `${d}${aSup(cnt)}` : `${d}`);
    d = d === 2 ? 3 : d + 2;
  }
  if (temp > 1) partes.push(`${temp}`);
  return partes.length > 1 || partes[0].includes("⁰") || partes[0].includes("²") || partes[0].includes("³") || partes[0].includes("⁴") ? partes.join(" × ") : null;
}

function raizN(indice, valor) {
  if (indice === 0) throw new Error("Índice 0 no válido");
  if (valor < 0) {
    if (Number.isInteger(indice) && Math.abs(indice) % 2 === 1) {
      return -Math.pow(-valor, 1 / indice);
    }
    throw new Error("Raíz par de negativo");
  }
  return Math.pow(valor, 1 / indice);
}

function rectAPolar(x, y) {
  const mag = Math.hypot(x, y);
  const rad = Math.atan2(y, x);
  const ang = modoRadianes ? `${rad.toFixed(4)} rad` : `${(rad * 180 / Math.PI).toFixed(4)}°`;
  return `${Number(mag.toFixed(4))} ∠ ${ang}`;
}

function polarARect(r, ang) {
  const rad = modoRadianes ? ang : ang * Math.PI / 180;
  const x = Number((r * Math.cos(rad)).toFixed(4));
  const y = Number((r * Math.sin(rad)).toFixed(4));
  const signo = y < 0 ? "-" : "+";
  return `${x} ${signo} j${Math.abs(y)}`;
}

function evaluarCientifica(exprRaw) {
  if (!exprRaw.trim()) return "0";
  ultimoEstadoSD = null;
  try {
    // 1. Evaluación racional exacta (fracciones a/b y divisiones racionales)
    const tieneFraccion = exprRaw.includes("⌟");
    const resFrac = evaluarFraccionExacta(exprRaw);
    if (resFrac && (tieneFraccion || resFrac.den > 1)) {
      if (tieneFraccion) {
        ultimoEstadoSD = { frac: resFrac, paso: 0 };
        return resFrac.toString();
      } else {
        ultimoEstadoSD = { frac: resFrac, paso: 2 };
        return resFrac.toDecimal();
      }
    }

    // 2. Evaluación científica general
    let expr = exprRaw.trim()
      .replace(/(\d+)\s*⌟\s*(\d+)/g, "($1/$2)")
      .replace(/\bANS\b/g, `(${ultimoAns})`)
      .replace(/eˣ\(/g, "Math.exp(")
      .replace(/10ˣ\(/g, "pow10(")
      .replace(/×10\^(-?\d+)/g, "*(1e$1)")
      .replace(/\^/g, "**")
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/π/g, "Math.PI")
      .replace(/\be\b/g, "Math.E")
      .replace(/sin⁻¹\(/g, "asin(")
      .replace(/cos⁻¹\(/g, "acos(")
      .replace(/tan⁻¹\(/g, "atan(")
      .replace(/R→P\(/g, "rectAPolar(")
      .replace(/P→R\(/g, "polarARect(")
      .replace(/∛\(/g, "cbrt(")
      .replace(/(\([^()]+\)|\d+(?:\.\d+)?)\s*ˣ√\s*\(([^()]+)\)/g, "raizN($1, $2)")
      .replace(/(\([^()]+\)|\d+(?:\.\d+)?)\s*ˣ√\s*(-?\d+(?:\.\d+)?)/g, "raizN($1, $2)")
      .replace(/√\(/g, "Math.sqrt(")
      .replace(/abs\(/g, "Math.abs(")
      .replace(/(\([^()]+\)|\d+)\s*nCr\s*(\([^()]+\)|\d+)/g, "nCr($1, $2)")
      .replace(/(\([^()]+\)|\d+)\s*nPr\s*(\([^()]+\)|\d+)/g, "nPr($1, $2)");

    expr = expr.replace(/(\d+)!/g, "factorial($1)");
    expr = expr.replace(/(\([^()]+\))!/g, "factorial$1");
    expr = expr.replace(/(\d+(?:\.\d+)?|\))%(?!\s*(?:\d|\.|\(|[A-Za-z_]))/g, "($1/100)");
    expr = expr.replace(/(\d)(\(|Math\.PI|Math\.E|Math\.exp|Math\.abs|nCr|nPr|pow10|sin|cos|tan|asin|acos|atan|sqrt|cbrt|log|ln)/g, "$1*$2");
    expr = expr.replace(/(\))(\d|\(|Math\.PI|Math\.E|Math\.exp|pow10)/g, "$1*$2");
    expr = expr.replace(/(Math\.PI|Math\.E)(\d|\(|Math\.PI|Math\.E|Math\.exp|Math\.abs|nCr|nPr|pow10|sin|cos|tan|asin|acos|atan|sqrt|cbrt|log|ln)/g, "$1*$2");

    const sin = x => Math.sin(modoRadianes ? x : x * Math.PI / 180);
    const cos = x => Math.cos(modoRadianes ? x : x * Math.PI / 180);
    const tan = x => Math.tan(modoRadianes ? x : x * Math.PI / 180);
    const asin = x => modoRadianes ? Math.asin(x) : Math.asin(x) * 180 / Math.PI;
    const acos = x => modoRadianes ? Math.acos(x) : Math.acos(x) * 180 / Math.PI;
    const atan = x => modoRadianes ? Math.atan(x) : Math.atan(x) * 180 / Math.PI;
    const log = x => Math.log10(x);
    const ln = x => Math.log(x);
    const cbrt = x => raizN(3, x);
    const pow10 = x => Math.pow(10, x);

    const fn = new Function(
      "sin", "cos", "tan", "asin", "acos", "atan", "log", "ln", "cbrt", "pow10", "raizN", "factorial", "nCr", "nPr", "rectAPolar", "polarARect",
      `return (${expr});`
    );
    const res = fn(sin, cos, tan, asin, acos, atan, log, ln, cbrt, pow10, raizN, factorial, nCr, nPr, rectAPolar, polarARect);

    if (typeof res === "string") return res;
    if (typeof res === "number") {
      if (!Number.isFinite(res)) return "Error matemático";
      const fConv = decimalAFraccion(res);
      if (fConv && fConv.den > 1) ultimoEstadoSD = { frac: fConv, paso: 0 };
      return String(Number(res.toPrecision(12)));
    }
    return String(res);
  } catch (e) {
    return "Error de sintaxis";
  }
}

const envolventes = new Set(["sin(", "cos(", "tan(", "sin⁻¹(", "cos⁻¹(", "tan⁻¹(", "√(", "∛(", "log(", "ln(", "eˣ(", "10ˣ(", "R→P(", "P→R(", "abs("]);
const opsCont = new Set(["+", "-", "×", "÷", "^", "ˣ√(", "ˣ√", "%", "!", "⌟", "nCr", "nPr"]);

document.querySelectorAll("#tab-cientifica button[data-val]").forEach(btn => {
  btn.addEventListener("click", () => {
    const val = btn.dataset.val;
    const limpio = expresion.trim();

    if (val === "C") {
      if (exprBasicaEl) exprBasicaEl.textContent = "";
      expresion = "";
      esResultado = false;
      ultimoEstadoSD = null;
    } else if (val === "DEL") {
      esResultado = false;
      ultimoEstadoSD = null;
      const tokens = ["sin⁻¹(", "cos⁻¹(", "tan⁻¹(", "R→P(", "P→R(", "eˣ(", "10ˣ(", "sin(", "cos(", "tan(", "log(", "ln(", "√(", "∛(", "ˣ√(", "ˣ√", "×10^-", "×10^", "*10^-", "ANS", "abs(", "nCr", "nPr"];
      const match = tokens.find(t => expresion.endsWith(t));
      expresion = match ? expresion.slice(0, -match.length) : expresion.slice(0, -1);
    } else if (val === "=") {
      const resSci = evaluarCientifica(limpio);
      if (limpio) {
        const esNumValido = !resSci.startsWith("Error") && !resSci.includes("∠") && !resSci.includes(" j");
        if (esNumValido) {
          ultimoAns = resSci.includes("/") ? resSci.replace("/", "⌟") : resSci;
        }
        const valReusar = esNumValido ? (resSci.includes("/") ? resSci.replace("/", "⌟") : resSci) : limpio;
        agregarHistorial("sci", `${limpio} = ${resSci}`, valReusar);
      }
      expresion = resSci;
      esResultado = !expresion.startsWith("Error");
    } else if (val === "x²") {
      ultimoEstadoSD = null;
      if (limpio && !limpio.startsWith("Error") && !/[+\-×÷^(,%]$/.test(limpio)) {
        expresion = /^[0-9.]+$/.test(limpio) ? `${limpio}^2` : `(${limpio})^2`;
      } else {
        expresion += "^2";
      }
      esResultado = false;
    } else if (val === "1/x") {
      ultimoEstadoSD = null;
      if (limpio && !limpio.startsWith("Error") && !/[+\-×÷^(,%]$/.test(limpio)) {
        expresion = `1/(${limpio})`;
      } else {
        expresion += "1/(";
      }
      esResultado = false;
    } else if (val === "±") {
      ultimoEstadoSD = null;
      if (!limpio || limpio.startsWith("Error")) {
        expresion = "-";
      } else if (limpio.startsWith("-(") && limpio.endsWith(")")) {
        expresion = limpio.slice(2, -1);
      } else if (/^-[0-9./⌟]+$/.test(limpio)) {
        expresion = limpio.slice(1);
      } else if (/^[0-9./⌟]+$/.test(limpio)) {
        expresion = `-${limpio}`;
      } else {
        expresion = `-(${limpio})`;
      }
      esResultado = false;
    } else if (envolventes.has(val) && limpio && !limpio.startsWith("Error") && !/[+\-×÷^(,%]$/.test(limpio)) {
      ultimoEstadoSD = null;
      if ((val === "R→P(" || val === "P→R(") && !limpio.includes(",")) {
        expresion = `${val}${limpio},`;
      } else {
        expresion = `${val}${limpio})`;
      }
      esResultado = false;
    } else if (esResultado && limpio) {
      ultimoEstadoSD = null;
      const baseCont = limpio.includes("/") ? limpio.replace("/", "⌟") : limpio;
      if (val === "!") {
        expresion = /[+\-×÷^ ]/.test(baseCont) ? `(${baseCont})!` : `${baseCont}!`;
      } else if (opsCont.has(val) || val.startsWith("×10^") || val.startsWith("*10^")) {
        expresion = baseCont + val;
      } else {
        expresion = val;
      }
      esResultado = false;
    } else {
      ultimoEstadoSD = null;
      if (limpio.startsWith("Error")) expresion = "";
      esResultado = false;
      expresion += val;
    }
    pantalla.value = expresion;
  });
});

// ================= 2. ÁLGEBRA BOOLEANA =================
const inputBool = document.getElementById("input-booleana");
const salidaBool = document.getElementById("salida-booleana");
const eqBox = document.getElementById("ecuaciones-booleana");
const tablaVer = document.getElementById("tabla-verdad");

document.querySelectorAll("#tab-booleana button[data-bval]").forEach(btn => {
  btn.addEventListener("click", () => {
    inputBool.value += btn.dataset.bval;
  });
});

document.getElementById("btn-bool-del").addEventListener("click", () => {
  inputBool.value = inputBool.value.slice(0, -1);
});

document.getElementById("btn-bool-clear").addEventListener("click", () => {
  inputBool.value = "";
  salidaBool.textContent = "SALIDA ACTUAL: -";
  eqBox.innerHTML = "<div><strong>Ecuación Reducida:</strong> -</div><div><strong>Equiv. De Morgan:</strong> -</div>";
  tablaVer.textContent = "Tabla de verdad aquí...";
});

function evaluarBooleana() {
  const raw = inputBool.value.trim();
  if (!raw) return;
  try {
    let s = raw.toUpperCase()
      .replace(/[’´]/g, "'")
      .replace(/\+/g, " OR ")
      .replace(/[·*×]/g, " AND ")
      .replace(/[~!]/g, " NOT ");

    const rawTokens = s.match(/\b(?:XNOR|NAND|NOR|XOR|AND|OR|NOT)\b|[A-H01]|\(|\)|'/g);
    if (!rawTokens) throw new Error("Expresión inválida");

    const tokens = [];
    for (const tok of rawTokens) {
      if (tok === "'") {
        if (!tokens.length) throw new Error("Apóstrofe mal ubicado");
        if (tokens[tokens.length - 1] === ")") {
          let nivel = 0, idx = tokens.length - 1;
          while (idx >= 0) {
            if (tokens[idx] === ")") nivel++;
            else if (tokens[idx] === "(") { nivel--; if (nivel === 0) break; }
            idx--;
          }
          if (nivel !== 0) throw new Error("Paréntesis desbalanceados");
          tokens.splice(idx, 0, "NOT");
        } else if (/^[A-H01]$/.test(tokens[tokens.length - 1])) {
          const v = tokens.pop();
          tokens.push("NOT", v);
        }
      } else {
        tokens.push(tok);
      }
    }

    const finalTokens = [];
    for (let i = 0; i < tokens.length; i++) {
      finalTokens.push(tokens[i]);
      if (i + 1 < tokens.length) {
        const cur = tokens[i], nxt = tokens[i + 1];
        const finOp = /^[A-H01]$/.test(cur) || cur === ")";
        const iniOp = /^[A-H01]$/.test(nxt) || nxt === "(" || nxt === "NOT";
        if (finOp && iniOp) finalTokens.push("AND");
      }
    }

    const vars = [...new Set(finalTokens.filter(t => /^[A-H]$/.test(t)))].sort();
    if (!vars.length) throw new Error("Usa variables A, B, C, D");

    let jsExpr = finalTokens.join(" ");
    for (let k = 0; k < 8; k++) {
      jsExpr = jsExpr
        .replace(/(\([^()]+\)|NOT\s+[A-H01]|[A-H01])\s+NAND\s+(\([^()]+\)|NOT\s+[A-H01]|[A-H01])/g, "(!($1 && $2))")
        .replace(/(\([^()]+\)|NOT\s+[A-H01]|[A-H01])\s+NOR\s+(\([^()]+\)|NOT\s+[A-H01]|[A-H01])/g, "(!($1 || $2))")
        .replace(/(\([^()]+\)|NOT\s+[A-H01]|[A-H01])\s+XNOR\s+(\([^()]+\)|NOT\s+[A-H01]|[A-H01])/g, "(!(Boolean($1) !== Boolean($2)))");
    }
    jsExpr = jsExpr
      .replace(/\bXOR\b/g, "!==")
      .replace(/\bAND\b/g, "&&")
      .replace(/\bOR\b/g, "||")
      .replace(/\bNOT\b/g, "!");

    const fn = new Function(...vars, `return Number(Boolean(${jsExpr}));`);

    const valsPuntual = vars.map(v => {
      const chk = document.getElementById(`chk-${v}`);
      return chk && chk.checked ? 1 : 0;
    });
    const outActual = fn(...valsPuntual);
    salidaBool.textContent = `SALIDA ACTUAL: ${outActual}`;
    salidaBool.style.color = "var(--green)";

    const total = 1 << vars.length;
    const filas = [`${vars.join(" | ")} | SALIDA`, "-".repeat(vars.length * 4 + 7)];
    const minterms = [];

    for (let i = 0; i < total; i++) {
      const comb = vars.map((_, idx) => (i >> (vars.length - 1 - idx)) & 1);
      const r = fn(...comb);
      filas.push(`${comb.join(" | ")} |   ${r}`);
      if (r === 1) minterms.push(comb);
    }

    const reducida = quineMcCluskey(vars, minterms);
    let demorgan = reducida;
    if (reducida.includes(" + ")) {
      const terms = reducida.split(" + ").map(t => t.includes("·") ? `(${t})'` : (t.endsWith("'") ? t.slice(0, -1) : `${t}'`));
      demorgan = `(${terms.join(" · ")})'`;
    } else if (reducida.includes("·")) {
      const facs = reducida.split("·").map(f => f.endsWith("'") ? f.slice(0, -1) : `${f}'`);
      demorgan = `(${facs.join(" + ")})'`;
    }

    eqBox.innerHTML = `<div><strong>Ecuación Reducida:</strong> ${reducida}</div><div><strong>Equiv. De Morgan:</strong> ${demorgan}</div>`;
    if (!window._skipBoolHist) agregarHistorial("bool", `${raw} => ${reducida}`, raw);
    tablaVer.textContent = filas.join("\n");
  } catch (err) {
    salidaBool.textContent = "SALIDA: ERROR DE SINTAXIS";
    salidaBool.style.color = "var(--red)";
  }
}

function quineMcCluskey(vars, minterms) {
  const n = vars.length;
  if (!minterms.length) return "0 (Siempre Falso)";
  if (minterms.length === (1 << n)) return "1 (Siempre Verdadero)";

  let grupos = new Map();
  minterms.forEach(m => {
    const ones = m.reduce((a, b) => a + b, 0);
    if (!grupos.has(ones)) grupos.set(ones, new Set());
    grupos.get(ones).add(m.join(","));
  });

  const primos = new Set();
  while (grupos.size > 0) {
    const nuevos = new Map();
    const usados = new Set();
    const claves = [...grupos.keys()].sort((a, b) => a - b);

    for (let i = 0; i < claves.length - 1; i++) {
      for (const s1 of grupos.get(claves[i])) {
        for (const s2 of grupos.get(claves[i + 1])) {
          const t1 = s1.split(","), t2 = s2.split(",");
          const diffs = [];
          for (let idx = 0; idx < n; idx++) if (t1[idx] !== t2[idx]) diffs.push(idx);
          if (diffs.length === 1) {
            usados.add(s1); usados.add(s2);
            const comb = [...t1]; comb[diffs[0]] = "-";
            const ones = comb.filter(x => x === "1").length;
            if (!nuevos.has(ones)) nuevos.set(ones, new Set());
            nuevos.get(ones).add(comb.join(","));
          }
        }
      }
    }
    for (const g of grupos.values()) {
      for (const t of g) if (!usados.has(t)) primos.add(t);
    }
    grupos = nuevos;
  }

  const cubiertos = new Set();
  const terminos = [];
  const listaPrimos = [...primos].sort((a, b) => (b.match(/-/g) || []).length - (a.match(/-/g) || []).length);

  for (const pStr of listaPrimos) {
    const imp = pStr.split(",");
    let cubre = false;
    minterms.forEach((m, mIdx) => {
      if (!cubiertos.has(mIdx) && imp.every((v, i) => v === "-" || Number(v) === m[i])) {
        cubre = true;
        cubiertos.add(mIdx);
      }
    });
    if (cubre) {
      const partes = imp.map((v, i) => v === "1" ? vars[i] : (v === "0" ? `${vars[i]}'` : null)).filter(Boolean);
      terminos.push(partes.join("·"));
    }
  }
  return terminos.join(" + ");
}

document.getElementById("btn-eval-bool").addEventListener("click", evaluarBooleana);
["chk-A", "chk-B", "chk-C", "chk-D"].forEach(id => {
  document.getElementById(id).addEventListener("change", evaluarBooleana);
});

// ================= 3. BASES Y BITS (DINÁMICO + CORRIMIENTO) =================
let base1 = 10, base2 = 10, opBase = "+";

function convertirCampoAlCambiarBase(inputId, viejaBase, nuevaBase) {
  const el = document.getElementById(inputId);
  const txt = el.value.trim();
  if (!txt) return;
  const num = parseInt(txt, viejaBase);
  if (!Number.isNaN(num)) {
    el.value = num.toString(nuevaBase).toUpperCase();
  }
}

document.querySelectorAll("#base1-radios .rad-btn").forEach(b => {
  b.addEventListener("click", () => {
    const nueva = Number(b.dataset.base);
    if (nueva !== base1) {
      convertirCampoAlCambiarBase("base-val1", base1, nueva);
      base1 = nueva;
    }
    document.querySelectorAll("#base1-radios .rad-btn").forEach(x => x.classList.remove("active"));
    b.classList.add("active");
    calcularBases(true);
  });
});

document.querySelectorAll("#base2-radios .rad-btn").forEach(b => {
  b.addEventListener("click", () => {
    const nueva = Number(b.dataset.base);
    if (nueva !== base2) {
      convertirCampoAlCambiarBase("base-val2", base2, nueva);
      base2 = nueva;
    }
    document.querySelectorAll("#base2-radios .rad-btn").forEach(x => x.classList.remove("active"));
    b.classList.add("active");
    calcularBases(true);
  });
});

document.querySelectorAll("#base-ops .op-b-btn").forEach(b => {
  b.addEventListener("click", () => {
    document.querySelectorAll("#base-ops .op-b-btn").forEach(x => x.classList.remove("active"));
    b.classList.add("active");
    opBase = b.dataset.op;
    if (opBase === "<<" || opBase === ">>") {
      if (!document.getElementById("base-val2").value.trim()) {
        document.getElementById("base-val2").value = "1";
      }
      calcularBases(false);
    }
  });
});

function calcularBases(omitirHist = false) {
  const v1 = document.getElementById("base-val1").value.trim();
  const v2 = document.getElementById("base-val2").value.trim() || "0";
  if (!v1) return;

  const n1 = parseInt(v1, base1);
  const n2 = parseInt(v2, base2);
  if (Number.isNaN(n1) || Number.isNaN(n2)) {
    ["res-dec", "res-bin", "res-hex", "res-oct"].forEach(id => document.getElementById(id).textContent = "ERROR");
    return;
  }

  let res = 0;
  if (opBase === "+") res = n1 + n2;
  else if (opBase === "-") res = n1 - n2;
  else if (opBase === "*") res = n1 * n2;
  else if (opBase === "/") res = n2 === 0 ? NaN : Math.trunc(n1 / n2);
  else if (opBase === "<<") res = n1 << n2;
  else if (opBase === ">>") res = n1 >> n2;
  else if (opBase === "AND") res = n1 & n2;
  else if (opBase === "OR") res = n1 | n2;
  else if (opBase === "XOR") res = n1 ^ n2;

  if (Number.isNaN(res)) {
    ["res-dec", "res-bin", "res-hex", "res-oct"].forEach(id => document.getElementById(id).textContent = "ERROR");
    return;
  }

  document.getElementById("res-dec").textContent = res.toString(10);
  document.getElementById("res-bin").textContent = "0b" + res.toString(2);
  document.getElementById("res-hex").textContent = "0x" + res.toString(16).toUpperCase();
  document.getElementById("res-oct").textContent = "0o" + res.toString(8);
  const decStr = res.toString(10);
  expresion = decStr;
  ultimoAns = decStr;
  esResultado = true;
  ultimoEstadoSD = null;
  if (pantalla) pantalla.value = expresion;
  if (!omitirHist) {
    const noms = {10: "DEC", 2: "BIN", 16: "HEX", 8: "OCT"};
    agregarHistorial("base", `${v1}(${noms[base1]}) ${opBase} ${v2}(${noms[base2]}) = DEC ${res.toString(10)} | HEX ${res.toString(16).toUpperCase()}`, {v1, base1, opBase, v2, base2});
  }
}

let campoBaseActivo = "base-val1";
["base-val1", "base-val2"].forEach(id => {
  const inp = document.getElementById(id);
  if (inp) {
    inp.addEventListener("focus", () => {
      campoBaseActivo = id;
      actualizarTecladoBases();
    });
  }
});

function actualizarTecladoBases() {
  const baseActiva = campoBaseActivo === "base-val1" ? base1 : base2;
  const validos = "0123456789ABCDEF".slice(0, baseActiva);
  document.querySelectorAll("#bases-keypad .base-key").forEach(btn => {
    btn.disabled = !validos.includes(btn.dataset.bkey);
  });
}

document.querySelectorAll("#base1-radios .rad-btn, #base2-radios .rad-btn").forEach(b => {
  b.addEventListener("click", () => setTimeout(actualizarTecladoBases, 0));
});

document.querySelectorAll("#bases-keypad .base-key").forEach(btn => {
  btn.addEventListener("click", () => {
    const inp = document.getElementById(campoBaseActivo);
    if (!inp || btn.disabled) return;
    if (campoBaseActivo === "base-val2" && inp.value === "0") inp.value = "";
    inp.value += btn.dataset.bkey;
  });
});

document.querySelectorAll("#bases-keypad .base-key-act").forEach(btn => {
  btn.addEventListener("click", () => {
    const inp = document.getElementById(campoBaseActivo);
    if (!inp) return;
    if (btn.dataset.bact === "DEL") {
      inp.value = inp.value.slice(0, -1);
    } else {
      inp.value = campoBaseActivo === "base-val2" ? "0" : "";
    }
  });
});

actualizarTecladoBases();

document.getElementById("btn-bases-calc").addEventListener("click", () => calcularBases(false));
document.getElementById("btn-bases-clear").addEventListener("click", () => {
  document.getElementById("base-val1").value = "";
  document.getElementById("base-val2").value = "0";
  ["res-dec", "res-bin", "res-hex", "res-oct"].forEach(id => document.getElementById(id).textContent = "-");
});

// ================= 4. DEMOS DE GUÍA =================
document.getElementById("demo-fasor").addEventListener("click", () => {
  document.querySelector('[data-tab="tab-cientifica"]').click();
  expresion = "R→P(3,4)";
  esResultado = false;
  pantalla.value = expresion;
});

document.getElementById("demo-bool").addEventListener("click", () => {
  document.querySelector('[data-tab="tab-booleana"]').click();
  inputBool.value = "(A'BC) or (CD)";
  evaluarBooleana();
});

document.getElementById("demo-hex").addEventListener("click", () => {
  document.querySelector('[data-tab="tab-bases"]').click();
  document.getElementById("base-val1").value = "FF";
  document.querySelector('#base1-radios [data-base="16"]').click();
  document.getElementById("base-val2").value = "0";
  calcularBases(false);
});

// Registrar Service Worker para modo Offline / PWA
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

// ================= GESTOR DE HISTORIAL DESPLEGABLE (SCI / BOOL / BASE) =================
const historiales = { sci: [], basic: [], bool: [], base: [] };
function obtenerBucketSci() { return document.body.classList.contains("modo-basico") ? "basic" : "sci"; }

function refrescarHistorialUI(tipo) {
  const bucket = tipo === "sci" ? obtenerBucketSci() : tipo;
  const lista = document.getElementById(`hist-list-${tipo}`);
  const btn = document.querySelector(`.btn-hist-toggle[data-hist="${tipo}"]`);
  const drawer = document.getElementById(`hist-drawer-${tipo}`);
  if (!lista || !btn || !drawer) return;

  lista.innerHTML = "";
  historiales[bucket].forEach(item => {
    const li = document.createElement("li");
    li.textContent = item.label;
    li.addEventListener("click", () => {
      if (tipo === "sci") {
        expresion = item.payload;
        esResultado = false;
        pantalla.value = expresion;
      } else if (tipo === "bool") {
        inputBool.value = item.payload;
        window._skipBoolHist = true;
        evaluarBooleana();
        window._skipBoolHist = false;
      } else if (tipo === "base") {
        const p = item.payload;
        base1 = p.base1; base2 = p.base2; opBase = p.opBase;
        document.querySelectorAll("#base1-radios .rad-btn").forEach(x => x.classList.toggle("active", Number(x.dataset.base) === base1));
        document.querySelectorAll("#base2-radios .rad-btn").forEach(x => x.classList.toggle("active", Number(x.dataset.base) === base2));
        document.querySelectorAll("#base-ops .op-b-btn").forEach(x => x.classList.toggle("active", x.dataset.op === opBase));
        document.getElementById("base-val1").value = p.v1;
        document.getElementById("base-val2").value = p.v2;
        calcularBases(true);
      }
      
      refrescarHistorialUI(tipo);
    });
    lista.appendChild(li);
  });

  const esEn = document.getElementById("btn-lang")?.textContent === "ES";
  const tit = esEn ? "History" : "Historial";
  const flecha = drawer.classList.contains("hidden") ? "▼" : "▲";
  btn.textContent = `🕒 ${tit} (${historiales[bucket].length}) ${flecha}`;
}

function agregarHistorial(tipo, label, payload) {
  const bucket = tipo === "sci" ? obtenerBucketSci() : tipo;
  historiales[bucket].unshift({ label, payload });
  refrescarHistorialUI(tipo);
}

document.querySelectorAll(".btn-hist-toggle").forEach(btn => {
  btn.addEventListener("click", () => {
    const tipo = btn.dataset.hist;
    document.getElementById(`hist-drawer-${tipo}`).classList.toggle("hidden");
    refrescarHistorialUI(tipo);
  });
});

document.querySelectorAll(".btn-hist-clear").forEach(btn => {
  btn.addEventListener("click", () => {
    const tipo = btn.dataset.hist;
    const bucket = tipo === "sci" ? obtenerBucketSci() : tipo;
    historiales[bucket] = [];
    refrescarHistorialUI(tipo);
  });
});

// ================= HUEVO DE PASCUA: MODO BÁSICO EN LOS 3 BOTONES "=" =================
let ultimaTabAntesDeBasico = "tab-cientifica";
const botonesIgualTodos = [
  document.getElementById("btn-igual"),
  document.getElementById("btn-eval-bool"),
  document.getElementById("btn-bases-calc")
].filter(Boolean);

botonesIgualTodos.forEach((btnEq) => {
  let timerHold = null;
  let bloqueoClick = false;

  btnEq.addEventListener("contextmenu", (e) => e.preventDefault());
  btnEq.addEventListener("selectstart", (e) => e.preventDefault());

  const iniciarHold = () => {
    bloqueoClick = false;
    clearTimeout(timerHold);
    timerHold = setTimeout(() => {
      bloqueoClick = true;
      const entrandoABasico = !document.body.classList.contains("modo-basico");
      if (!window._snapPantalla) {
        window._snapPantalla = {
          sci: { exp: "", val: "", esRes: false, sd: null },
          basic: { exp: "", val: "", esRes: false, sd: null }
        };
      }
      if (entrandoABasico) {
        window._snapPantalla.sci = { exp: expresion, val: pantalla ? pantalla.value : "", esRes: esResultado, sd: ultimoEstadoSD };
        const b = window._snapPantalla.basic;
        expresion = b.exp; esResultado = b.esRes; ultimoEstadoSD = b.sd;
        if (pantalla) pantalla.value = b.val;
        if (exprBasicaEl) exprBasicaEl.textContent = "";
        const tabActiva = document.querySelector(".tab-btn.active");
        if (tabActiva && tabActiva.dataset.tab) {
          ultimaTabAntesDeBasico = tabActiva.dataset.tab;
        }
        document.body.classList.add("modo-basico");
        document.querySelector('[data-tab="tab-cientifica"]')?.click();
      } else {
        window._snapPantalla.basic = { exp: expresion, val: pantalla ? pantalla.value : "", esRes: esResultado, sd: ultimoEstadoSD };
        const s = window._snapPantalla.sci;
        expresion = s.exp; esResultado = s.esRes; ultimoEstadoSD = s.sd;
        if (pantalla) pantalla.value = s.val;
        if (exprBasicaEl) exprBasicaEl.textContent = "";
        document.body.classList.remove("modo-basico");
        document.querySelector(`[data-tab="${ultimaTabAntesDeBasico}"]`)?.click();
      }
      const h1 = document.getElementById("app-title");
      if (h1) {
        if (!h1.dataset.fullHtml) h1.dataset.fullHtml = h1.innerHTML;
        h1.innerHTML = entrandoABasico
          ? '<span style="color:#4ade80; font-weight:700;">Calc HADASA</span>'
          : h1.dataset.fullHtml;
      }
      if (typeof refrescarHistorialUI === "function") refrescarHistorialUI("sci");
      if (navigator.vibrate) navigator.vibrate(80);
    }, 1000);
  };

  const cancelarHold = () => clearTimeout(timerHold);

  btnEq.addEventListener("pointerdown", iniciarHold);
  btnEq.addEventListener("pointerup", cancelarHold);
  btnEq.addEventListener("pointerleave", cancelarHold);
  btnEq.addEventListener("pointercancel", cancelarHold);

  btnEq.addEventListener("click", (e) => {
    if (bloqueoClick) {
      e.stopImmediatePropagation();
      bloqueoClick = false;
    }
  }, true);
});

// ================= QUICK STUDY FORMULA SHEET (📄) =================
document.addEventListener("click", (e) => {
  if (e.target && e.target.closest("#btn-notes")) {
    document.getElementById("notes-overlay")?.classList.remove("hidden");
  }
  if (e.target && e.target.closest("#btn-notes-close")) {
    document.getElementById("notes-overlay")?.classList.add("hidden");
  }
});
// ================= BOTTOM BANNER ROTATION (HADASA LOGO PALETTE + FUTURE PROJECTS) =================
const slidesBanner = [
  {
    title: 'HADASA · ENGINEERING &amp; LOGIC',
    sub: '<strong style="color:#60a5fa;">H</strong>ub for <strong style="color:#60a5fa;">A</strong>gile <strong style="color:#4ade80;">D</strong>ata <strong style="color:#4ade80;">&amp;</strong> <strong style="color:#ffe135;">S</strong>oftware <strong style="color:#ffe135;">A</strong>pplications',
    href: 'https://hadasapps.com'
  },
  {
    title: 'RFC WEB TOOL · BY HADASA',
    sub: 'Business &amp; Co. Tax ID Calculator · hadasapps.com',
    href: 'https://hadasapps.com'
  }
  // Future HADASA projects can be added right here!
];
let idxBanner = 0;
function rotarBannerHadasa() {
  const slot = document.getElementById("hadasa-ad-slot");
  const tEl = document.getElementById("banner-slide-title");
  const sEl = document.getElementById("banner-slide-sub");
  if (!slot || !tEl || !sEl) return;
  idxBanner = (idxBanner + 1) % slidesBanner.length;
  const s = slidesBanner[idxBanner];
  slot.style.opacity = "0.35";
  setTimeout(() => {
    tEl.innerHTML = s.title;
    sEl.innerHTML = s.sub;
    slot.href = s.href;
    document.getElementById("bdot-0")?.classList.toggle("active", idxBanner === 0);
    document.getElementById("bdot-1")?.classList.toggle("active", idxBanner === 1);
    slot.style.opacity = "1";
  }, 220);
}
setInterval(rotarBannerHadasa, 6000);

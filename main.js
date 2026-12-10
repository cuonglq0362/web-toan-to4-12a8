const PROGRESS_KEY = "toan12-progress";

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {};
  } catch {
    return {};
  }
}

function saveProgress(data) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(data));
}

function renderMath(root = document.body) {
  if (!window.renderMathInElement) return;
  window.renderMathInElement(root, {
    delimiters: [
      { left: "\\[", right: "\\]", display: true },
      { left: "\\(", right: "\\)", display: false }
    ],
    throwOnError: false
  });
}

function markCurrentNav() {
  const file = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".site-nav a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === file || (file === "" && href === "index.html")) {
      link.setAttribute("aria-current", "page");
    }
  });
}

function setupNav() {
  const button = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (!button || !nav) return;
  button.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    button.setAttribute("aria-expanded", String(open));
  });
}

function setupTheme() {
  const saved = localStorage.getItem("toan12-theme");
  if (saved === "dark" || saved === "light") {
    document.documentElement.dataset.theme = saved;
  }
  const button = document.querySelector(".theme-toggle");
  if (!button) return;
  const paint = () => {
    const dark = document.documentElement.dataset.theme === "dark";
    button.textContent = dark ? "Giao diện sáng" : "Giao diện tối";
  };
  paint();
  button.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("toan12-theme", next);
    paint();
  });
}

function setupProgress() {
  const data = loadProgress();
  document.querySelectorAll("[data-done]").forEach((button) => {
    const id = button.dataset.done;
    const paint = () => {
      button.textContent = data[id] ? "Đã học xong chương này" : "Đánh dấu đã học xong";
      button.setAttribute("aria-pressed", String(Boolean(data[id])));
    };
    paint();
    button.addEventListener("click", () => {
      data[id] = !data[id];
      saveProgress(data);
      paint();
    });
  });

  const bar = document.querySelector("[data-progress-bar]");
  const label = document.querySelector("[data-progress-label]");
  if (bar && label) {
    const ids = ["khao-sat", "tich-phan", "oxyz", "xac-suat", "mu-logarit", "so-phuc"];
    const done = ids.filter((id) => data[id]).length;
    bar.style.width = `${(done / ids.length) * 100}%`;
    label.textContent = `${done}/${ids.length} chương đã đánh dấu`;
  }

  document.querySelectorAll("[data-check]").forEach((node) => {
    if (data[node.dataset.check]) node.hidden = false;
  });
}

function setupSearch() {
  const input = document.querySelector("[data-search]");
  if (!input) return;
  const cards = [...document.querySelectorAll("[data-formula]")];
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    cards.forEach((card) => {
      const hay = card.textContent.toLowerCase();
      card.classList.toggle("hidden", q && !hay.includes(q));
    });
  });
}

function numberValue(id) {
  const raw = document.getElementById(id).value.trim().replace(",", ".");
  if (raw === "") return null;
  const value = Number(raw);
  return Number.isFinite(value) ? value : NaN;
}

function fmt(n) {
  if (!Number.isFinite(n)) return "không xác định";
  const rounded = Math.round(n * 1e6) / 1e6;
  return String(rounded);
}

function setupMonotonicity() {
  const form = document.getElementById("mono-tool");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const a = numberValue("mono-a");
    const b = numberValue("mono-b");
    const c = numberValue("mono-c");
    const out = document.getElementById("mono-out");
    if ([a, b, c].some((v) => v === null || Number.isNaN(v))) {
      out.innerHTML = "<p>Hãy nhập đủ ba hệ số là số thực.</p>";
      return;
    }
    out.innerHTML = describeDerivative(a, b, c);
    renderMath(out);
  });
}

function term(coef, variable, started) {
  if (coef === 0) return "";
  const abs = Math.abs(coef) === 1 && variable ? "" : fmt(Math.abs(coef));
  const body = `${abs}${variable}`;
  if (!started) return coef < 0 ? `-${body}` : body;
  return coef < 0 ? `-${body}` : `+${body}`;
}

function polyQuadratic(a, b, c) {
  const aText = term(a, "x^2", false);
  const bText = term(b, "x", aText !== "");
  const cText = term(c, "", aText !== "" || bText !== "");
  return `${aText}${bText}${cText}` || "0";
}

function describeDerivative(a, b, c) {
  const head = `\\(f'(x)=${polyQuadratic(a, b, c)}\\). `;
  if (a === 0 && b === 0) {
    if (c > 0) return `<p>${head}Đạo hàm là hằng số dương, nên \\(f\\) đồng biến trên \\(\\mathbb{R}\\).</p>`;
    if (c < 0) return `<p>${head}Đạo hàm là hằng số âm, nên \\(f\\) nghịch biến trên \\(\\mathbb{R}\\).</p>`;
    return `<p>${head}Đạo hàm bằng 0, nên \\(f\\) là hàm hằng.</p>`;
  }
  if (a === 0) {
    const root = -c / b;
    const before = b > 0 ? "âm" : "dương";
    const after = b > 0 ? "dương" : "âm";
    const left = b > 0 ? "nghịch biến" : "đồng biến";
    const right = b > 0 ? "đồng biến" : "nghịch biến";
    return `<p>${head}Đây là đạo hàm bậc nhất, nghiệm \\(x=${fmt(root)}\\). \\(f'\\) ${before} trên \\((-\\infty; ${fmt(root)})\\) và ${after} trên \\((${fmt(root)}; +\\infty)\\).</p>
      <p>Vậy \\(f\\) ${left} trên \\((-\\infty; ${fmt(root)}]\\) và ${right} trên \\([${fmt(root)}; +\\infty)\\).</p>`;
  }

  const delta = b * b - 4 * a * c;
  if (delta < 0) {
    const trend = a > 0 ? "đồng biến" : "nghịch biến";
    return `<p>${head}\\(\\Delta=${fmt(delta)}<0\\), \\(f'\\) không đổi dấu và cùng dấu với \\(a\\).</p><p>Vậy \\(f\\) ${trend} trên \\(\\mathbb{R}\\).</p>`;
  }
  if (delta === 0) {
    const trend = a > 0 ? "đồng biến" : "nghịch biến";
    const root = -b / (2 * a);
    return `<p>${head}\\(\\Delta=0\\), \\(f'\\) bằng 0 tại \\(x=${fmt(root)}\\) và không đổi dấu.</p><p>Vậy \\(f\\) ${trend} trên \\(\\mathbb{R}\\).</p>`;
  }
  const sqrt = Math.sqrt(delta);
  let x1 = (-b - sqrt) / (2 * a);
  let x2 = (-b + sqrt) / (2 * a);
  if (x1 > x2) [x1, x2] = [x2, x1];
  if (a > 0) {
    return `<p>${head}\\(\\Delta=${fmt(delta)}>0\\), hai nghiệm \\(x_1=${fmt(x1)}\\), \\(x_2=${fmt(x2)}\\).</p>
      <p>\\(f'>0\\) trên \\((-\\infty; ${fmt(x1)})\\) và \\((${fmt(x2)}; +\\infty)\\), \\(f'<0\\) trên \\((${fmt(x1)}; ${fmt(x2)})\\).</p>
      <p>\\(f\\) đồng biến trên \\((-\\infty; ${fmt(x1)}]\\) và \\([${fmt(x2)}; +\\infty)\\), nghịch biến trên \\([${fmt(x1)}; ${fmt(x2)}]\\). Cực đại tại \\(x=${fmt(x1)}\\), cực tiểu tại \\(x=${fmt(x2)}\\).</p>`;
  }
  return `<p>${head}\\(\\Delta=${fmt(delta)}>0\\), hai nghiệm \\(x_1=${fmt(x1)}\\), \\(x_2=${fmt(x2)}\\).</p>
    <p>Vì \\(a<0\\), \\(f'\\) dương giữa hai nghiệm và âm bên ngoài.</p>
    <p>\\(f\\) nghịch biến trên \\((-\\infty; ${fmt(x1)}]\\) và \\([${fmt(x2)}; +\\infty)\\), đồng biến trên \\([${fmt(x1)}; ${fmt(x2)}]\\). Cực tiểu tại \\(x=${fmt(x1)}\\), cực đại tại \\(x=${fmt(x2)}\\).</p>`;
}

function setupQuadraticExtrema() {
  const form = document.getElementById("quad-tool");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const a = numberValue("quad-a");
    const b = numberValue("quad-b");
    const c = numberValue("quad-c");
    const m = numberValue("quad-m");
    const n = numberValue("quad-n");
    const out = document.getElementById("quad-out");
    if ([a, b, c, m, n].some((v) => v === null || Number.isNaN(v))) {
      out.innerHTML = "<p>Hãy nhập đủ các hệ số và hai đầu mút.</p>";
      return;
    }
    if (m > n) {
      out.innerHTML = "<p>Cần \\(m \\le n\\). Hãy đổi lại hai đầu mút.</p>";
      renderMath(out);
      return;
    }
    const f = (x) => a * x * x + b * x + c;
    const points = [m, n];
    let vertexNote = "Hàm bậc nhất hoặc hàm hằng, chỉ cần so sánh hai đầu mút.";
    if (a !== 0) {
      const vertex = -b / (2 * a);
      vertexNote = `Hoành độ đỉnh \\(x=${fmt(vertex)}\\).`;
      if (vertex >= m && vertex <= n) points.push(vertex);
    }
    const values = points.map((x) => ({ x, y: f(x) }));
    const max = values.reduce((p, q) => (q.y > p.y ? q : p));
    const min = values.reduce((p, q) => (q.y < p.y ? q : p));
    const rows = values
      .map((item) => `<li>\\(f(${fmt(item.x)})=${fmt(item.y)}\\)</li>`)
      .join("");
    out.innerHTML = `<p>${vertexNote} Các giá trị cần so sánh:</p><ul>${rows}</ul>
      <p>Trên \\([${fmt(m)}; ${fmt(n)}]\\), giá trị lớn nhất là \\(${fmt(max.y)}\\) tại \\(x=${fmt(max.x)}\\), giá trị nhỏ nhất là \\(${fmt(min.y)}\\) tại \\(x=${fmt(min.x)}\\).</p>`;
    renderMath(out);
  });
}

function setupComplex() {
  const form = document.getElementById("complex-tool");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const a = numberValue("z-a");
    const b = numberValue("z-b");
    const c = numberValue("z-c");
    const d = numberValue("z-d");
    const out = document.getElementById("complex-out");
    if ([a, b, c, d].some((v) => v === null || Number.isNaN(v))) {
      out.innerHTML = "<p>Hãy nhập đủ phần thực và phần ảo của hai số phức.</p>";
      return;
    }
    const sumRe = a + c;
    const sumIm = b + d;
    const prodRe = a * c - b * d;
    const prodIm = a * d + b * c;
    const mod = Math.hypot(a, b);
    out.innerHTML = `<ul>
      <li>\\(z_1+z_2=${complexTex(sumRe, sumIm)}\\)</li>
      <li>\\(z_1\\cdot z_2=${complexTex(prodRe, prodIm)}\\)</li>
      <li>Liên hợp của \\(z_1\\) là \\(${complexTex(a, -b)}\\)</li>
      <li>\\(|z_1|=${fmt(mod)}\\)</li>
    </ul>`;
    renderMath(out);
  });
}

function complexTex(re, im) {
  if (im === 0) return fmt(re);
  if (re === 0) return im === 1 ? "i" : im === -1 ? "-i" : `${fmt(im)}i`;
  const imPart = im === 1 ? "+i" : im === -1 ? "-i" : im < 0 ? `${fmt(im)}i` : `+${fmt(im)}i`;
  return `${fmt(re)}${imPart}`;
}

document.addEventListener("DOMContentLoaded", () => {
  markCurrentNav();
  setupNav();
  setupTheme();
  setupProgress();
  setupSearch();
  setupMonotonicity();
  setupQuadraticExtrema();
  setupComplex();
  renderMath();
});

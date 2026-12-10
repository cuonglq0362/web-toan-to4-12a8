const QUIZ = [
  {
    chapter: "Khảo sát",
    prompt: "Cho \\(f(x)=x^3-3x^2+1\\). Tập hợp các \\(x\\) để \\(f'(x)<0\\) là",
    choices: ["\\((-\\infty;0)\\)", "\\((0;2)\\)", "\\((2;+\\infty)\\)", "\\((-\\infty;2)\\)"],
    answer: 1,
    explain: "\\(f'(x)=3x^2-6x=3x(x-2)\\). Hệ số bậc cao dương nên \\(f'\\) âm giữa hai nghiệm \\(0\\) và \\(2\\)."
  },
  {
    chapter: "Khảo sát",
    prompt: "Giá trị nhỏ nhất của \\(f(x)=x^2-2x\\) trên đoạn \\([0;3]\\) bằng",
    choices: ["\\(0\\)", "\\(-1\\)", "\\(3\\)", "\\(2\\)"],
    answer: 1,
    explain: "\\(f'(x)=2x-2=0\\) tại \\(x=1\\in[0;3]\\). \\(f(0)=0\\), \\(f(1)=-1\\), \\(f(3)=3\\). GTNN là \\(-1\\)."
  },
  {
    chapter: "Khảo sát",
    prompt: "Đường tiệm cận ngang của \\(y=\\dfrac{2x^2+1}{x^2-4}\\) là",
    choices: ["\\(y=2\\)", "\\(y=1\\)", "\\(y=0\\)", "\\(x=2\\)"],
    answer: 0,
    explain: "Bậc tử bằng bậc mẫu. Tiệm cận ngang là \\(y=\\dfrac{2}{1}=2\\). \\(x=\\pm 2\\) là tiệm cận đứng."
  },
  {
    chapter: "Khảo sát",
    prompt: "Đường tiệm cận xiên của \\(y=\\dfrac{x^2+x+1}{x+1}\\) là",
    choices: ["\\(y=x+1\\)", "\\(y=x\\)", "\\(y=x-1\\)", "\\(y=1\\)"],
    answer: 1,
    explain: "Chia đa thức: \\(\\dfrac{x^2+x+1}{x+1}=x+\\dfrac{1}{x+1}\\). Tiệm cận xiên là \\(y=x\\), tiệm cận đứng là \\(x=-1\\)."
  },
  {
    chapter: "Mũ và logarit",
    prompt: "Nghiệm của phương trình \\(4^x-3\\cdot 2^x-4=0\\) là",
    choices: ["\\(x=1\\)", "\\(x=2\\)", "\\(x=4\\)", "\\(x=-1\\)"],
    answer: 1,
    explain: "Đặt \\(t=2^x>0\\). Phương trình thành \\(t^2-3t-4=0\\), tức \\((t-4)(t+1)=0\\). Nhận \\(t=4\\), nên \\(x=2\\)."
  },
  {
    chapter: "Mũ và logarit",
    prompt: "Giá trị của \\(\\log_9 27\\) bằng",
    choices: ["\\(3\\)", "\\(\\dfrac{3}{2}\\)", "\\(\\dfrac{2}{3}\\)", "\\(9\\)"],
    answer: 1,
    explain: "\\(9=3^2\\), \\(27=3^3\\), nên \\(\\log_9 27=\\dfrac{3}{2}\\)."
  },
  {
    chapter: "Tích phân",
    prompt: "Tích phân \\(\\displaystyle\\int_1^e \\dfrac{1}{x}\\,dx\\) bằng",
    choices: ["\\(0\\)", "\\(e\\)", "\\(1\\)", "\\(\\ln 2\\)"],
    answer: 2,
    explain: "\\(\\displaystyle\\int_1^e \\dfrac{1}{x}\\,dx=\\ln|x|\\Big|_1^e=\\ln e-\\ln 1=1\\)."
  },
  {
    chapter: "Số phức",
    prompt: "Môđun của số phức \\(3-4i\\) bằng",
    choices: ["\\(5\\)", "\\(7\\)", "\\(1\\)", "\\(\\sqrt{7}\\)"],
    answer: 0,
    explain: "\\(|3-4i|=\\sqrt{3^2+(-4)^2}=\\sqrt{25}=5\\)."
  },
  {
    chapter: "Oxyz",
    prompt: "Khoảng cách từ gốc \\(O\\) đến mặt phẳng \\(x+2y+2z-6=0\\) bằng",
    choices: ["\\(6\\)", "\\(3\\)", "\\(2\\)", "\\(1\\)"],
    answer: 2,
    explain: "\\(d=\\dfrac{|-6|}{\\sqrt{1^2+2^2+2^2}}=\\dfrac{6}{3}=2\\)."
  },
  {
    chapter: "Oxyz",
    prompt: "Trung điểm của đoạn \\(AB\\) với \\(A(1;2;-1)\\), \\(B(3;0;1)\\) là",
    choices: ["\\((2;1;0)\\)", "\\((4;2;0)\\)", "\\((2;1;1)\\)", "\\((1;1;0)\\)"],
    answer: 0,
    explain: "Mỗi tọa độ trung điểm là trung bình cộng: \\(\\left(\\dfrac{1+3}{2};\\dfrac{2+0}{2};\\dfrac{-1+1}{2}\\right)=(2;1;0)\\)."
  },
  {
    chapter: "Xác suất",
    prompt: "Hộp có 6 bi đỏ và 4 bi xanh. Rút cùng lúc 2 bi. Xác suất được 2 bi xanh là",
    choices: ["\\(\\dfrac{2}{15}\\)", "\\(\\dfrac{4}{10}\\)", "\\(\\dfrac{1}{5}\\)", "\\(\\dfrac{2}{5}\\)"],
    answer: 0,
    explain: "\\(P=\\dfrac{C_4^2}{C_{10}^2}=\\dfrac{6}{45}=\\dfrac{2}{15}\\)."
  },
  {
    chapter: "Xác suất",
    prompt: "Máy A làm \\(60\\%\\) sản phẩm, tỉ lệ phế phẩm \\(2\\%\\). Máy B làm phần còn lại, tỉ lệ phế phẩm \\(5\\%\\). Biết một sản phẩm là phế phẩm. Xác suất nó do máy A làm là",
    choices: ["\\(\\dfrac{3}{8}\\)", "\\(\\dfrac{1}{2}\\)", "\\(\\dfrac{3}{5}\\)", "\\(\\dfrac{2}{5}\\)"],
    answer: 0,
    explain: "\\(P(H)=0{,}02\\cdot 0{,}6+0{,}05\\cdot 0{,}4=0{,}032\\). \\(P(A|H)=\\dfrac{0{,}012}{0{,}032}=\\dfrac{3}{8}\\)."
  }
];

function choiceLabel(index) {
  return String.fromCharCode(65 + index);
}

function renderQuiz() {
  const root = document.getElementById("quiz-root");
  if (!root) return;
  root.innerHTML = QUIZ.map((item, index) => {
    const choices = item.choices.map((choice, choiceIndex) => `
      <label>
        <input type="radio" name="q${index}" value="${choiceIndex}">
        ${choiceLabel(choiceIndex)}. ${choice}
      </label>
    `).join("");
    return `
      <fieldset class="quiz-card" data-index="${index}">
        <legend>Câu ${index + 1}. ${item.chapter}</legend>
        <p>${item.prompt}</p>
        ${choices}
        <p class="explain" hidden></p>
      </fieldset>
    `;
  }).join("");
  if (window.renderMathInElement) {
    window.renderMathInElement(root, {
      delimiters: [
        { left: "\\[", right: "\\]", display: true },
        { left: "\\(", right: "\\)", display: false }
      ],
      throwOnError: false
    });
  }
}

function gradeQuiz() {
  const scoreBox = document.getElementById("scorebox");
  let score = 0;
  QUIZ.forEach((item, index) => {
    const card = document.querySelector(`.quiz-card[data-index="${index}"]`);
    const selected = card.querySelector("input:checked");
    const explain = card.querySelector(".explain");
    card.classList.remove("correct", "wrong");
    const ok = selected && Number(selected.value) === item.answer;
    if (ok) score += 1;
    card.classList.add(ok ? "correct" : "wrong");
    explain.hidden = false;
    explain.innerHTML = `${ok ? "Đúng." : `Chưa đúng. Đáp án là ${choiceLabel(item.answer)}.`} ${item.explain}`;
  });
  if (window.renderMathInElement) {
    window.renderMathInElement(scoreBox.parentElement, {
      delimiters: [
        { left: "\\[", right: "\\]", display: true },
        { left: "\\(", right: "\\)", display: false }
      ],
      throwOnError: false
    });
  }
  scoreBox.hidden = false;
  const ratio = score / QUIZ.length;
  const remark = ratio === 1 ? "Nắm chắc phần này." : ratio >= 0.7 ? "Nền ổn, xem lại các câu khoanh đỏ." : "Nên đọc lại chương tương ứng trước khi làm đề dài.";
  scoreBox.innerHTML = `<h2>${score}/${QUIZ.length} câu đúng</h2><p>${remark}</p>`;
  scoreBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

document.addEventListener("DOMContentLoaded", () => {
  renderQuiz();
  const form = document.getElementById("quiz-form");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    gradeQuiz();
  });
  document.getElementById("quiz-reset")?.addEventListener("click", () => {
    form.reset();
    document.querySelectorAll(".quiz-card").forEach((card) => {
      card.classList.remove("correct", "wrong");
      const explain = card.querySelector(".explain");
      explain.hidden = true;
      explain.innerHTML = "";
    });
    const scoreBox = document.getElementById("scorebox");
    scoreBox.hidden = true;
    scoreBox.innerHTML = "";
  });
});

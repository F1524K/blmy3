const screens = Array.from(document.querySelectorAll(".screen"));
const heroImage = document.querySelector(".hero-media img");
const choiceGrid = document.querySelector("#choiceGrid");
const stepImage = document.querySelector("#stepImage");
const stepCaption = document.querySelector("#stepCaption");
const stepKicker = document.querySelector("#stepKicker");
const stepTitle = document.querySelector("#stepTitle");
const stepText = document.querySelector("#stepText");
const progressText = document.querySelector("#progressText");
const progressFill = document.querySelector("#progressFill");
const resultReason = document.querySelector("#resultReason");
const toast = document.querySelector("#toast");
const canvas = document.querySelector("#luxCanvas");
const ctx = canvas.getContext("2d");

const heroImages = [
  "./assets/web/hero-01.jpg",
  "./assets/web/hero-02.jpg",
  "./assets/web/hero-03.jpg",
  "./assets/web/hero-04.jpg",
  "./assets/web/hero-05.jpg",
  "./assets/web/hero-06.jpg",
];

const questions = [
  {
    image: "./assets/web/q01.jpg",
    caption: "Anı 01",
    kicker: "İlk bakış",
    title: "Bu fotoğrafa bakınca ilk ne kalıyor?",
    text: "Aynanın içinde yakalanmış bir an var. En çok hangi tarafı görüyorsun?",
    choices: [
      {
        label: "Gülüşümüz",
        text: "Yan yana gelince istemeden hafifleyen, yüzü gülen tarafımız.",
        tone: "joy",
      },
      {
        label: "Birbirimize yaklaşmamız",
        text: "Ne olursa olsun arada hâlâ kapanmayan o mesafe.",
        tone: "trust",
      },
    ],
  },
  {
    image: "./assets/web/q02.jpg",
    caption: "Anı 02",
    kicker: "Masa meselesi",
    title: "Bir masada yan yana oturunca biz neye benziyoruz?",
    text: "Konuşmanın, susmanın ve aynı anda gülmenin kendine ait bir hali var.",
    choices: [
      {
        label: "Huzurlu bir yere",
        text: "Fazla gösterişsiz ama insanın içine iyi gelen bir yakınlık.",
        tone: "calm",
      },
      {
        label: "Bitmemiş bir konuşmaya",
        text: "Masada duran şey sadece yemek değil, yarım kalan cümleler de.",
        tone: "memory",
      },
    ],
  },
  {
    image: "./assets/web/q03.jpg",
    caption: "Anı 03",
    kicker: "Yan yana",
    title: "Ceyda'nın yanında Faik'in en iyi hali hangisi?",
    text: "Bazı fotoğraflar insanın kendini hangi kişiye dönüştürdüğünü belli eder.",
    choices: [
      {
        label: "Daha dikkatli hali",
        text: "Ceyda'yı incitmemek için daha özenli, daha açık, daha net olan hali.",
        tone: "trust",
      },
      {
        label: "Daha cesur hali",
        text: "Kaçmadan, saklanmadan, hissettiğini olduğu gibi söyleyen hali.",
        tone: "courage",
      },
    ],
  },
  {
    image: "./assets/web/q04.jpg",
    caption: "Anı 04",
    kicker: "Denge",
    title: "Buzun üstünde en önemli şey ne?",
    text: "Kayabilirsin, dengen bozulabilir; mesele düşmeden önce birbirini tutmak.",
    choices: [
      {
        label: "Düşünce bırakmamak",
        text: "Tartışma olunca kestirip atmadan, önce birbirini tutabilmek.",
        tone: "calm",
      },
      {
        label: "Beraber gülmek",
        text: "Zor anı bile yumuşatabilen o küçük ortak enerji.",
        tone: "joy",
      },
    ],
  },
  {
    image: "./assets/web/q05.jpg",
    caption: "Anı 05",
    kicker: "Ayna",
    title: "Aynada iki kişi görünce hikaye ne oluyor?",
    text: "Bir kare bazen dışarıdan görüneni değil, içeride kalanı anlatır.",
    choices: [
      {
        label: "Biz gibi",
        text: "Adı konmasa bile yan yana durunca kendini belli eden bir şey.",
        tone: "memory",
      },
      {
        label: "Korunması gereken bir şey",
        text: "Daha hassas, daha dürüst, daha dikkatli davranılması gereken bir bağ.",
        tone: "trust",
      },
    ],
  },
  {
    image: "./assets/web/q06.jpg",
    caption: "Anı 06",
    kicker: "Son soru",
    title: "Bir anıya bakınca karar neyi dinlemeli?",
    text: "Kalp de mantık da burada konuşsun. Hangisi daha baskın geliyor?",
    choices: [
      {
        label: "Kalbin bildiğini",
        text: "İnsan bazen cevabı zaten içinde taşır, sadece duymak zor gelir.",
        tone: "courage",
      },
      {
        label: "Davranışın göstereceğini",
        text: "Güven, tek bir cümleyle değil; tekrar eden doğru davranışla kurulur.",
        tone: "trust",
      },
    ],
  },
];

const resultCopy = {
  trust:
    "Çünkü seçtiğin yol en çok şunu anlattı: bu hikayenin ihtiyacı büyük laflar değil, güveni sabırla ve dürüst davranışla yeniden kurmak. Ben o emeği vermeye hazırım.",
  joy:
    "Çünkü seçtiğin yol bizim yan yana gelince ağırlaşmadığımızı, aksine daha canlı ve daha gerçek olduğumuzu gösterdi. Bu hissin adı konmayı hak ediyor.",
  calm:
    "Çünkü seçtiğin yol en çok sakinliği anlattı: tartışınca bitirmek yerine durup anlamayı, kırılınca kaçmak yerine konuşmayı. Ben bu kez yanında kalmayı seçiyorum.",
  memory:
    "Çünkü seçtiğin yol bazı anıların sadece geçmişte kalmadığını gösterdi. Doğru emek, doğru dürüstlük ve doğru sakinlikle bu hikaye yeniden güzel olabilir.",
  courage:
    "Çünkü seçtiğin yol cesaret istedi: hisleri saklamadan söylemek, güveni davranışla göstermek ve bu hikayeye net bir isim vermek. Benim cevabım net.",
};

let currentStep = 0;
let heroIndex = 0;
let toastTimer;
let particles = [];
const scores = {
  trust: 0,
  joy: 0,
  calm: 0,
  memory: 0,
  courage: 0,
};

function setScreen(name) {
  screens.forEach((screen) => {
    screen.classList.toggle("is-active", screen.dataset.screen === name);
  });
}

function resetScores() {
  Object.keys(scores).forEach((key) => {
    scores[key] = 0;
  });
}

function renderStep() {
  const step = questions[currentStep];
  const progress = ((currentStep + 1) / questions.length) * 100;

  stepImage.src = step.image;
  stepCaption.textContent = step.caption;
  stepKicker.textContent = step.kicker;
  stepTitle.textContent = step.title;
  stepText.textContent = step.text;
  progressText.textContent = `${currentStep + 1} / ${questions.length}`;
  progressFill.style.width = `${progress}%`;
  choiceGrid.innerHTML = "";

  step.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.className = "choice-card";
    button.type = "button";
    button.innerHTML = `
      <span>${index + 1}</span>
      <strong>${choice.label}</strong>
      <p>${choice.text}</p>
    `;
    button.addEventListener("click", () => chooseOption(choice));
    choiceGrid.appendChild(button);
  });
}

function chooseOption(choice) {
  scores[choice.tone] += 1;
  showToast("Seçim kaydedildi. Sıradaki anı açılıyor.");

  if (currentStep < questions.length - 1) {
    currentStep += 1;
    renderStep();
    return;
  }

  showResult();
}

function showResult() {
  const route = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  resultReason.textContent = resultCopy[route];
  setScreen("result");
  celebrate(24);
}

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

function celebrate(amount = 48) {
  showToast("Kalp sonucu açıldı.");
  for (let i = 0; i < amount; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.animationDelay = `${Math.random() * 320}ms`;
    piece.style.background = ["#7ee6a8", "#11a66b", "#dff7e8", "#d7bd79", "#ef9fb7"][
      Math.floor(Math.random() * 5)
    ];
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 1700);
  }
}

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.floor(window.innerWidth * ratio);
  canvas.height = Math.floor(window.innerHeight * ratio);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  const count = Math.max(42, Math.min(92, Math.floor(window.innerWidth / 16)));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    speed: 0.1 + Math.random() * 0.32,
    size: 0.9 + Math.random() * 1.9,
    drift: -0.22 + Math.random() * 0.44,
  }));
}

function drawCanvas() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  particles.forEach((particle, index) => {
    particle.y += particle.speed;
    particle.x += particle.drift;

    if (particle.y > window.innerHeight + 12) particle.y = -12;
    if (particle.x < -12) particle.x = window.innerWidth + 12;
    if (particle.x > window.innerWidth + 12) particle.x = -12;

    ctx.beginPath();
    ctx.fillStyle = `rgba(126, 230, 168, ${0.12 + (index % 5) * 0.026})`;
    ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    ctx.fill();
  });

  for (let i = 0; i < particles.length - 1; i += 1) {
    const current = particles[i];
    const next = particles[i + 1];
    const distance = Math.hypot(current.x - next.x, current.y - next.y);
    if (distance < 150) {
      ctx.beginPath();
      ctx.strokeStyle = `rgba(126, 230, 168, ${0.09 * (1 - distance / 150)})`;
      ctx.lineWidth = 1;
      ctx.moveTo(current.x, current.y);
      ctx.lineTo(next.x, next.y);
      ctx.stroke();
    }
  }

  requestAnimationFrame(drawCanvas);
}

document.querySelector("[data-start]").addEventListener("click", () => {
  currentStep = 0;
  resetScores();
  renderStep();
  setScreen("decision");
});

document.querySelector("[data-shuffle]").addEventListener("click", () => {
  heroIndex = (heroIndex + 1) % heroImages.length;
  heroImage.src = heroImages[heroIndex];
  showToast("Başlangıç fotoğrafı değişti.");
});

document.querySelectorAll("[data-reset]").forEach((button) => {
  button.addEventListener("click", () => {
    currentStep = 0;
    resetScores();
    setScreen("intro");
  });
});

document.querySelector("[data-celebrate]").addEventListener("click", () => celebrate());

const preview = new URLSearchParams(window.location.search).get("preview");
if (preview === "question") {
  renderStep();
  setScreen("decision");
}
if (preview === "result") {
  resultReason.textContent = resultCopy.trust;
  setScreen("result");
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
drawCanvas();

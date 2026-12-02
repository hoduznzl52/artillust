/*
  호끼 커미션 페이지 설정 및 기능
  이미지 경로와 기본 가격은 이 파일 위쪽 설정만 수정하면 됩니다.
*/

/* =========================
   1. 여기부터 개인 설정
   ========================= */
const SITE_CONFIG = {
  // 페이지 최상단 메인 이미지. 없으면 빈 문자열로 둡니다.
  mainVisualImage: "", // 예: "images/main-visual.webp"

  // 기존 인트로 대표 이미지. 없으면 빈 문자열로 둡니다.
  heroImage: "", // 예: "images/hero.webp"

  /*
    샘플은 데스크톱에서 두 장씩, 작은 화면에서 한 장씩 보여줍니다.
    thumb: 갤러리에서 먼저 불러올 가벼운 미리보기 파일
    full: 클릭했을 때 크게 보여줄 원본 파일 (GIF/움짤도 가능)
    썸네일과 원본을 따로 쓰면 초기 로딩이 훨씬 가벼워집니다.
  */
  samples: [
    // 아래 파일명으로 이미지를 넣으면 작품 샘플 7장이 자동으로 연결됩니다.
    // thumb는 가벼운 썸네일, full은 클릭했을 때 열리는 고화질 원본입니다.
    { thumb: "artillust/images/thumbs/sample-01.png", full: "artillust/images/originals/sample-01.png", alt: "작품 샘플 1" },
    { thumb: "artillust/images/thumbs/sample-02.png", full: "artillust/images/originals/sample-02.png", alt: "작품 샘플 2" },
    { thumb: "artillust/images/thumbs/sample-03.png", full: "artillust/images/originals/sample-03.png", alt: "작품 샘플 3" },
    { thumb: "artillust/images/thumbs/sample-04.png", full: "artillust/images/originals/sample-04.png", alt: "작품 샘플 4" },
    { thumb: "artillust/images/thumbs/sample-05.png", full: "artillust/images/originals/sample-05.png", alt: "작품 샘플 5" },
    { thumb: "artillust/images/thumbs/sample-06.png", full: "artillust/images/originals/sample-06.png", alt: "작품 샘플 6" },
    { thumb: "artillust/images/thumbs/sample-07.png", full: "artillust/images/originals/sample-07.png", alt: "작품 샘플 7" },
  ],

  // 작업 타입 기본 이미지. 타입을 선택하지 않았을 때 처음 보이는 이미지입니다.
  typeImage: "images/type-previews/default.webp",

  // 두상 / 반신 / 전신 버튼을 클릭했을 때 표시할 이미지입니다.
  // 이미지 경로는 원하는 파일로 바꿔도 됩니다.
  typePreviewImages: {
    bust: "images/type-previews/bust.webp",
    half: "images/type-previews/half.webp",
    full: "images/type-previews/full.webp"
  },

  // 이용 목적별 기본 가격. 방송용은 비상업용의 1.8배를 기준으로 설정합니다.
  // 인원 할인과 추가 옵션은 아래 계산 로직에서 별도로 적용합니다.
  pricesByPurpose: {
    personal: { bust: 60000, half: 80000, full: 120000 },
    broadcast: { bust: 90000, half: 120000, full: 200000 }
  },

  typeInfo: {
    bust: ["두상", "머리부터 어깨까지 / 캐릭터의 얼굴, 눈 등의 매력이 잘 표현됩니다."],
    half: ["반신", "허리부터 허벅지까지 / 캐릭터의 다양한 포즈를 취해볼 수 있습니다."],
    full: ["전신", "머리부터 발끝까지 / 캐릭터의 전체적인 포인트와 캐릭터성을 드러냅니다."]
  },

  /*
    작업 과정 / 주의사항 수정 방법
    - 과정: 아래 processSteps의 title 값을 원하는 내용으로 바꿉니다.
    - 주의사항: processNotes 배열의 문장을 바꾸거나 항목을 추가/삭제합니다.
    - 이 설정만 수정하면 홈페이지에 자동으로 반영됩니다.
  */
  processSteps: [
    { title: "문의" },
    { title: "결제" },
    { title: "자료 수집" },
    { title: "러프" },
    { title: "1차 컨펌" },
    { title: "배색" },
    { title: "2차 컨펌" },
    { title: "채색 및 보정" },
    { title: "완성" }
  ],
  processNotes: [
    "컨펌 횟수는 러프 후, 배색 후 총 2번입니다.",
    "2차 컨펌 이후 추가 컨펌은 내용에 따른 별도 금액이 발생합니다.",
    "작업 기한은 총 7일에서 14일 소요됩니다.",
    "별도의 사유가 없이 작업 완료가 늦어졌을 시 20% 환불해드립니다.",
    "과한 메카닉, 고어, 데포르메 등은 작업이 힘들 수 있습니다.",
    "기타 질문사항은 따로 문의해주시기 바랍니다."
  ]
};

/* =========================
   2. 이미지 출력
   ========================= */
function setImage(container, src, alt, options = {}) {
  if (!src) return;

  const image = document.createElement("img");
  image.src = src;
  image.alt = alt;
  image.decoding = "async";
  if (options.className) image.className = options.className;

  if (options.loading) image.loading = options.loading;
  if (options.fetchPriority) image.fetchPriority = options.fetchPriority;

  container.replaceChildren(image);
}

const mainVisualContainer = document.getElementById("mainVisualFrame");
const heroContainer = document.getElementById("heroArt");
const typeContainer = document.getElementById("typeVisual");

if (SITE_CONFIG.mainVisualImage) {
  setImage(mainVisualContainer, SITE_CONFIG.mainVisualImage, "페이지 상단 메인 이미지", {
    className: "main-visual-image",
    loading: "eager",
    fetchPriority: "high"
  });
}

if (SITE_CONFIG.heroImage) {
  setImage(heroContainer, SITE_CONFIG.heroImage, "호끼의 대표 일러스트", {
    loading: "eager",
    fetchPriority: "high"
  });
}

if (SITE_CONFIG.typeImage) {
  setImage(typeContainer, SITE_CONFIG.typeImage, "작업 타입 예시 이미지", {
    className: "type-preview-image",
    loading: "eager"
  });
}

// 타입별 이미지 파일은 미리 불러와 클릭 후 전환 지연을 줄입니다.
Object.values(SITE_CONFIG.typePreviewImages || {}).forEach((source) => {
  if (!source) return;
  const preview = new Image();
  preview.decoding = "async";
  preview.src = source;
});

/* =========================
   2-1. 작업 과정 / 주의사항
   내용은 위 SITE_CONFIG 배열에서 수정합니다.
   ========================= */
function renderProcessGuide() {
  const stepsContainer = document.getElementById("processSteps");
  const notesContainer = document.getElementById("processNotices");
  if (!stepsContainer || !notesContainer) return;

  const stepItems = Array.isArray(SITE_CONFIG.processSteps) ? SITE_CONFIG.processSteps : [];
  const noteItems = Array.isArray(SITE_CONFIG.processNotes) ? SITE_CONFIG.processNotes : [];

  const stepNodes = stepItems.map((step, index) => {
    const item = document.createElement("li");
    item.className = "process-step";

    const number = document.createElement("small");
    number.className = "process-step-number";
    number.textContent = `STEP ${String(index + 1).padStart(2, "0")}`;

    const title = document.createElement("strong");
    title.className = "process-step-title";
    title.textContent = step.title || `단계 ${index + 1}`;

    item.append(number, title);
    return item;
  });
  stepsContainer.replaceChildren(...stepNodes);

  const noteNodes = noteItems.map((note) => {
    const item = document.createElement("li");
    item.className = "process-notice";
    item.textContent = String(note);
    return item;
  });
  notesContainer.replaceChildren(...noteNodes);
}

renderProcessGuide();

/* =========================
   3. 작품 갤러리: 끊김 없는 연속 자동 슬라이드
   ========================= */
const galleryCards = document.getElementById("galleryCards");
const galleryPanel = document.querySelector(".gallery");
const previousButton = document.getElementById("prev");
const nextButton = document.getElementById("next");
const counter = document.getElementById("counter");
const galleryRange = document.getElementById("galleryRange");
const autoplayToggle = document.getElementById("autoplayToggle");
const visibleCount = 2;
const gallerySpeed = 40; // 초당 이동 픽셀: 숫자를 높이면 더 빠르게 흐릅니다.
const sampleCount = SITE_CONFIG.samples.length;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let galleryTrack = null;
let galleryOffset = 0;
let galleryStep = 0;
let galleryLoopWidth = 0;
let autoplayPaused = prefersReducedMotion;
let lastFrameTime = 0;
let galleryAnimationFrame = 0;
let isScrubbingRange = false;
let lastFocusedCard = null;

function createGalleryCard(sample, sampleIndex, isClone = false) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = `gallery-card${isClone ? " is-clone" : ""}`;
  card.dataset.sampleIndex = String(sampleIndex);
  card.setAttribute("aria-label", `${sample.alt || `작품 샘플 ${sampleIndex + 1}`} 크게 보기`);
  if (isClone) {
    card.setAttribute("aria-hidden", "true");
    card.tabIndex = -1;
  }

  const image = document.createElement("img");
  image.src = sample.thumb || sample.full;
  image.alt = sample.alt || `작품 샘플 ${sampleIndex + 1}`;
  image.loading = isClone || sampleIndex >= visibleCount ? "lazy" : "eager";
  image.decoding = "async";
  image.fetchPriority = !isClone && sampleIndex < visibleCount ? "high" : "low";

  const fallback = document.createElement("span");
  fallback.className = "gallery-card-placeholder";
  fallback.innerHTML = `<strong>SAMPLE ${String(sampleIndex + 1).padStart(2, "0")}</strong><small>images/thumbs/sample-${String(sampleIndex + 1).padStart(2, "0")}.webp</small>`;
  fallback.hidden = true;

  image.addEventListener("error", () => {
    image.hidden = true;
    fallback.hidden = false;
  }, { once: true });

  card.append(image, fallback);
card.addEventListener("click", () => {
  lastFocusedCard = galleryTrack?.querySelector(`.gallery-card:not(.is-clone)[data-sample-index="${sampleIndex}"]`) || card;
  openLightbox(sample.full || sample.thumb);

  // ▼ 마우스 클릭 지점이 아닌 '카드(또는 갤러리)의 고정된 위치'를 기준으로 계산
  const rect = card.getBoundingClientRect();
  const cardTop = rect.top + window.scrollY; 
  const targetTop = Math.max(40, cardTop - 150);

  const lb = document.getElementById("lightbox");
  if (lb) {
    const img = lb.querySelector("img");
    const closeBtn = lb.querySelector(".lightbox-close");
    const loading = lb.querySelector(".lightbox-loading");
    if (img) img.style.top = targetTop + "px";
    if (closeBtn) closeBtn.style.top = (targetTop - 15) + "px";
    if (loading) loading.style.top = (targetTop + 150) + "px";
  }
});
return card;

}

function readGalleryMetrics() {
  if (!galleryTrack || !sampleCount) return;
  const firstCard = galleryTrack.querySelector(".gallery-card");
  if (!firstCard) return;
  const styles = window.getComputedStyle(galleryTrack);
  const gap = Number.parseFloat(styles.columnGap || styles.gap) || 0;
  galleryStep = firstCard.getBoundingClientRect().width + gap;
  galleryLoopWidth = galleryStep * sampleCount;
}

function getGalleryProgress() {
  if (!galleryLoopWidth || !galleryStep) return 0;
  let progress = (galleryOffset - galleryLoopWidth) / galleryStep;
  progress = ((progress % sampleCount) + sampleCount) % sampleCount;
  return progress;
}

function normalizeGalleryOffset() {
  if (!galleryLoopWidth) return;
  while (galleryOffset < galleryLoopWidth) galleryOffset += galleryLoopWidth;
  while (galleryOffset >= galleryLoopWidth * 2) galleryOffset -= galleryLoopWidth;
}

function updateGalleryDisplay(updateSlider = true) {
  if (!galleryTrack || !sampleCount || !galleryLoopWidth) return;
  normalizeGalleryOffset();
  galleryTrack.style.transform = `translate3d(${-galleryOffset}px, 0, 0)`;

  const progress = getGalleryProgress();
  const activeIndex = Math.floor(progress) % sampleCount;
  counter.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(sampleCount).padStart(2, "0")}`;
  if (updateSlider && !isScrubbingRange) galleryRange.value = String(progress);
  galleryRange.max = String(sampleCount);
  galleryRange.style.setProperty("--range-progress", `${(progress / sampleCount) * 100}%`);
}

function renderGallery() {
  galleryCards.replaceChildren();

  if (!sampleCount) {
    const message = document.createElement("div");
    message.className = "gallery-placeholder";
    message.textContent = "script.js 상단의 samples 목록에 작품 이미지를 추가해 주세요.";
    galleryCards.append(message);
    counter.textContent = "0 / 0";
    galleryRange.disabled = true;
    previousButton.disabled = true;
    nextButton.disabled = true;
    autoplayToggle.disabled = true;
    return;
  }

  const track = document.createElement("div");
  track.className = "gallery-track";
  // 같은 7장 묶음을 세 번 이어 붙여 이동이 끝없이 자연스럽게 이어지게 합니다.
  for (let copyIndex = 0; copyIndex < 3; copyIndex += 1) {
    SITE_CONFIG.samples.forEach((sample, index) => {
      track.append(createGalleryCard(sample, index, copyIndex !== 1));
    });
  }

  galleryCards.append(track);
  galleryTrack = track;
  galleryRange.disabled = sampleCount <= 1;
  previousButton.disabled = sampleCount <= 1;
  nextButton.disabled = sampleCount <= 1;
  autoplayToggle.disabled = sampleCount <= 1;
  galleryRange.min = "0";
  galleryRange.max = String(sampleCount);
  galleryRange.step = "0.01";

  readGalleryMetrics();
  galleryOffset = galleryLoopWidth; // 가운데 이미지 묶음의 첫 작품부터 보여줍니다.
  updateGalleryDisplay();
  updateAutoplayButton();
}

function moveGallery(direction) {
  if (sampleCount <= 1 || !galleryStep) return;
  galleryOffset += direction * galleryStep;
  updateGalleryDisplay();
}

previousButton.addEventListener("click", () => moveGallery(-1));
nextButton.addEventListener("click", () => moveGallery(1));

galleryRange.addEventListener("pointerdown", () => { isScrubbingRange = true; });
galleryRange.addEventListener("input", () => {
  if (!galleryStep || !galleryLoopWidth) return;
  const selectedProgress = Number(galleryRange.value) % sampleCount;
  galleryOffset = galleryLoopWidth + selectedProgress * galleryStep;
  updateGalleryDisplay(false);
});
function releaseGalleryScrub() {
  if (!isScrubbingRange) return;
  isScrubbingRange = false;
  updateGalleryDisplay();
}
galleryRange.addEventListener("pointerup", releaseGalleryScrub);
galleryRange.addEventListener("pointercancel", releaseGalleryScrub);
window.addEventListener("pointerup", releaseGalleryScrub);

document.addEventListener("keydown", (event) => {
  if (event.target === galleryRange && ["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
    window.requestAnimationFrame(() => updateGalleryDisplay());
  }
});

function updateAutoplayButton() {
  autoplayToggle.textContent = autoplayPaused ? "자동재생 시작" : "자동재생 일시정지";
  autoplayToggle.setAttribute("aria-pressed", String(autoplayPaused));
}

autoplayToggle.addEventListener("click", () => {
  autoplayPaused = !autoplayPaused;
  lastFrameTime = 0;
  updateAutoplayButton();
});

function animateGallery(timestamp) {
  if (!galleryAnimationFrame) return;
  if (lastFrameTime === 0) lastFrameTime = timestamp;
  const elapsed = Math.min((timestamp - lastFrameTime) / 1000, 0.05);
  lastFrameTime = timestamp;

  const lightboxOpen = document.getElementById("lightbox")?.classList.contains("open");
  if (!autoplayPaused && !isScrubbingRange && !document.hidden && !lightboxOpen && galleryStep) {
    galleryOffset += gallerySpeed * elapsed;
    updateGalleryDisplay();
  }
  galleryAnimationFrame = window.requestAnimationFrame(animateGallery);
}

function runAutoplay() {
  if (galleryAnimationFrame) window.cancelAnimationFrame(galleryAnimationFrame);
  lastFrameTime = 0;
  galleryAnimationFrame = window.requestAnimationFrame(animateGallery);
}

window.addEventListener("resize", () => {
  const progress = getGalleryProgress();
  readGalleryMetrics();
  if (galleryStep) galleryOffset = galleryLoopWidth + progress * galleryStep;
  updateGalleryDisplay();
});
document.addEventListener("visibilitychange", () => { lastFrameTime = 0; });

/* =========================
   4. 작품 확대 보기
   ========================= */
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxLoading = document.getElementById("lightboxLoading");
const closeLightboxButton = document.getElementById("closeLightbox");

function openLightbox(source) {
  if (!source) return;

  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  lightboxImage.classList.remove("ready");
  lightboxLoading.classList.remove("hidden");
  lightboxLoading.textContent = "이미지를 불러오는 중...";

  // 썸네일이 아닌 원본 파일은 클릭한 순간에만 불러옵니다.
  lightboxImage.onload = () => {
    lightboxImage.classList.add("ready");
    lightboxLoading.classList.add("hidden");
  };
  lightboxImage.onerror = () => {
    lightboxLoading.textContent = "원본 이미지를 불러오지 못했습니다. images/originals 폴더의 파일명을 확인해 주세요.";
  };
  lightboxImage.src = source;
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  lightboxImage.removeAttribute("src");
  lightboxImage.classList.remove("ready");
  lightboxLoading.classList.remove("hidden");
  lightboxLoading.textContent = "이미지를 불러오는 중...";

  //if (lastFocusedCard && document.contains(lastFocusedCard)) lastFocusedCard.focus();
}

closeLightboxButton.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
});

/* =========================
   5. 작업 타입 선택
   ========================= */
const typeButtons = document.querySelectorAll(".type-option");
const typeName = document.getElementById("typeName");
const typeDescription = document.getElementById("typeDescription");
const baseTypeSelect = document.getElementById("baseType");

function selectType(type) {
  const info = SITE_CONFIG.typeInfo[type];
  if (!info) return;

  typeButtons.forEach((button) => {
    const isActive = button.dataset.type === type;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  typeName.textContent = info[0];
  typeDescription.textContent = info[1];
  baseTypeSelect.value = type;
  calculatePrice();
}

function showTypePreview(type) {
  const image = typeContainer?.querySelector(".type-preview-image");
  const source = SITE_CONFIG.typePreviewImages?.[type];
  if (!image || !source || image.getAttribute("src") === source) return;

  image.classList.add("is-fading");
  image.src = source;
  image.alt = `${SITE_CONFIG.typeInfo[type]?.[0] || "작업 타입"} 작업 예시 이미지`;
  requestAnimationFrame(() => image.classList.remove("is-fading"));
}

function resetTypePreview() {
  const image = typeContainer?.querySelector(".type-preview-image");
  if (!image || !SITE_CONFIG.typeImage || image.getAttribute("src") === SITE_CONFIG.typeImage) return;

  image.classList.add("is-fading");
  image.src = SITE_CONFIG.typeImage;
  image.alt = "작업 타입 예시 이미지";
  requestAnimationFrame(() => image.classList.remove("is-fading"));
}

typeButtons.forEach((button) => {
  const previewType = button.dataset.type;
  button.addEventListener("click", () => {
    selectType(previewType);
    showTypePreview(previewType);
  });
});

/* =========================
   6. 예상 견적 계산기 및 신청 양식 복사
   ========================= */
const quantityOutput = document.getElementById("quantity");
const decreaseQuantityButton = document.getElementById("decreaseQuantity");
const increaseQuantityButton = document.getElementById("increaseQuantity");
const totalOutput = document.getElementById("total");
const originalTotalOutput = document.getElementById("originalTotal");
const breakdownOutput = document.getElementById("breakdown");
const estimateNotice = document.getElementById("estimateNotice");
const extraOptions = document.querySelectorAll(".extra");
const priceModeButtons = document.querySelectorAll(".price-mode-button");
const otherOptionDetail = document.getElementById("otherOptionDetail");
const otherOptionCheckbox = document.querySelector('.extra[data-label="기타 옵션"]');
const otherOptionText = document.getElementById("otherOptionText");
const requestNote = document.getElementById("requestNote");
const copyEstimateButton = document.getElementById("copyEstimate");
const copyStatus = document.getElementById("copyStatus");
const commercialInquiryDialog = document.getElementById("commercialInquiryDialog");
const closeCommercialDialogButton = document.getElementById("closeCommercialDialog");

const PURPOSE_LABELS = {
  personal: "비상업용",
  broadcast: "방송용",
  commercial: "상업용"
};

let selectedPriceMode = "personal";
let quantity = 1;

function formatPrice(price) {
  return `${Number(price).toLocaleString("ko-KR")}원`;
}

function getSelectedOptionDetails() {
  return Array.from(extraOptions)
    .filter((option) => option.checked)
    .map((option) => ({
      label: option.dataset.label || option.parentElement.textContent.trim(),
      price: Number(option.dataset.price || 0),
      inquiry: option.dataset.inquiry === "true"
    }));
}

function updateQuantityDisplay() {
  quantityOutput.textContent = `${quantity}명`;
  decreaseQuantityButton.disabled = quantity <= 1;
}

function changeQuantity(amount) {
  quantity = Math.max(1, quantity + amount);
  updateQuantityDisplay();
  calculatePrice();
}

function calculatePrice() {
  const selectedType = baseTypeSelect.value;
  const purposePrices = SITE_CONFIG.pricesByPurpose?.[selectedPriceMode] || SITE_CONFIG.pricesByPurpose?.personal || {};
  const basePrice = Number(purposePrices[selectedType]) || 0;
  const selectedOptions = getSelectedOptionDetails();
  const pricedOptions = selectedOptions.filter((option) => !option.inquiry);
  const inquiryOptions = selectedOptions.filter((option) => option.inquiry);
  const optionPrice = pricedOptions.reduce((sum, option) => sum + option.price, 0);

  // 1명은 정가입니다. 2번째 인원은 10,000원, 3번째부터는 인당 20,000원 할인합니다.
  // 예: 정가 60,000원일 때 2명 110,000원 / 3명 150,000원 / 4명 190,000원.
  const originalTypeSubtotal = basePrice * quantity;
  const discountAmount = quantity <= 1
    ? 0
    : 10000 + (Math.max(0, quantity - 2) * 20000);
  const discountedTypeSubtotal = Math.max(0, originalTypeSubtotal - discountAmount);
  const totalPrice = discountedTypeSubtotal + optionPrice;

  if (originalTotalOutput) {
    originalTotalOutput.textContent = formatPrice(originalTypeSubtotal);
    originalTotalOutput.hidden = quantity <= 1;
  }
  totalOutput.textContent = formatPrice(totalPrice);
  const discountText = discountAmount > 0 ? ` - 인원 할인 ${formatPrice(discountAmount)}` : "";
  breakdownOutput.textContent =
    `기본 ${formatPrice(basePrice)} × ${quantity}명 (${formatPrice(originalTypeSubtotal)})${discountText} + 추가 옵션 ${formatPrice(optionPrice)}`;

  const notices = [`${PURPOSE_LABELS[selectedPriceMode]} 가격이 적용되었습니다.`];
  if (inquiryOptions.length) {
    notices.push(`${inquiryOptions.map((option) => option.label).join(", ")} 옵션은 합계에 포함되지 않으며 별도 문의가 필요합니다.`);
  }
  estimateNotice.textContent = `※ ${notices.join(" ")}`;
}

function selectPriceMode(mode) {
  if (!PURPOSE_LABELS[mode]) return;
    if (mode === "commercial") {
    if (commercialInquiryDialog && !commercialInquiryDialog.hasAttribute("open")) {
      // 1. 어두운 배경 띄우기
      let backdrop = document.getElementById("customCommercialBackdrop");
      if (!backdrop) {
        backdrop = document.createElement("div");
        backdrop.id = "customCommercialBackdrop";
        backdrop.style.cssText = "position:fixed; inset:0; background:rgba(0,0,0,0.65); z-index:999; backdrop-filter:blur(2px);";
        backdrop.addEventListener("click", () => closeCommercialPopup());
        document.body.appendChild(backdrop);
      }
      backdrop.style.display = "block";

      // 2. 버튼 위치 계산
      const targetBtn = document.querySelector('[data-mode="commercial"], [data-purpose="commercial"]') || document.activeElement;
      let fixedTop = 1500;
      if (targetBtn) {
        const rect = targetBtn.getBoundingClientRect();
        fixedTop = rect.top + document.documentElement.scrollTop + 150;
      }

      // 3. 핵심: .show() 대신 open 속성만 직접 켜서 브라우저 강제 스크롤 원천 차단!
      commercialInquiryDialog.setAttribute("open", "");
      commercialInquiryDialog.style.display = "block";
      commercialInquiryDialog.style.position = "absolute";
      commercialInquiryDialog.style.top = Math.max(40, fixedTop) + "px";
      commercialInquiryDialog.style.bottom = "auto";
      commercialInquiryDialog.style.left = "0";
      commercialInquiryDialog.style.right = "0";
      commercialInquiryDialog.style.margin = "0 auto";
      commercialInquiryDialog.style.zIndex = "1000";
    }
    return;
  }




  selectedPriceMode = mode;

  priceModeButtons.forEach((button) => {
    const selected = button.dataset.priceMode === mode;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  calculatePrice();
}

priceModeButtons.forEach((button) => {
  button.addEventListener("click", () => selectPriceMode(button.dataset.priceMode));
});

baseTypeSelect.addEventListener("change", () => {
  const info = SITE_CONFIG.typeInfo[baseTypeSelect.value];
  if (info) {
    typeName.textContent = info[0];
    typeDescription.textContent = info[1];
    showTypePreview(baseTypeSelect.value);
    typeButtons.forEach((button) => {
      const isActive = button.dataset.type === baseTypeSelect.value;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }
  calculatePrice();
});

decreaseQuantityButton.addEventListener("click", () => changeQuantity(-1));
increaseQuantityButton.addEventListener("click", () => changeQuantity(1));
extraOptions.forEach((option) => {
  option.addEventListener("change", () => {
    if (option === otherOptionCheckbox) {
      otherOptionDetail.hidden = !option.checked;
    }
    calculatePrice();
  });
});

function buildRequestText() {
  const selectedType = baseTypeSelect.value;
  const typeLabel = SITE_CONFIG.typeInfo[selectedType]?.[0] || selectedType;
  const selectedOptions = getSelectedOptionDetails();
  const hasInquiryOptions = selectedOptions.some((option) => option.inquiry);
  const optionLines = selectedOptions.length
    ? selectedOptions.map((option) => {
        const suffix = option.inquiry ? " (별도 문의)" : ` (+${formatPrice(option.price)})`;
        return `- ${option.label}${suffix}`;
      })
    : ["- 선택한 옵션 없음"];

  if (otherOptionCheckbox?.checked && otherOptionText.value.trim()) {
    optionLines.push(`  상세 내용: ${otherOptionText.value.trim()}`);
  }

  const lines = [
    "[커미션 신청 양식]",
    `사용 목적: ${PURPOSE_LABELS[selectedPriceMode]}`,
    `작업 타입: ${typeLabel}`,
    `인원수: ${quantity}명`,
    "추가 옵션:",
    ...optionLines,
    `예상 견적: ${totalOutput.textContent} (${PURPOSE_LABELS[selectedPriceMode]} 기준${hasInquiryOptions ? ", 별도 문의 옵션 금액 미포함" : ""})`,
    `인원 할인: ${quantity <= 1 ? "없음" : formatPrice(10000 + Math.max(0, quantity - 2) * 20000)}`,
    "요청사항 / 캐릭터 자료:",
    requestNote.value.trim() || "(내용 없음)"
  ];
  return lines.join("\n");
}

async function copyRequestText() {
  const text = buildRequestText();
  try {
    let copied = false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch (clipboardError) {
        // 클립보드 API가 차단된 환경에서는 아래의 대체 복사 방식을 사용합니다.
      }
    }

    if (!copied) {
      const temporary = document.createElement("textarea");
      temporary.value = text;
      temporary.setAttribute("readonly", "");
      temporary.style.position = "fixed";
      temporary.style.opacity = "0";
      document.body.appendChild(temporary);
      temporary.select();
      copied = document.execCommand("copy");
      temporary.remove();
      if (!copied) throw new Error("클립보드 복사에 실패했습니다.");
    }

    copyStatus.textContent = "신청 양식이 복사되었습니다. 아트머그 문의창에 붙여넣어 주세요.";
  } catch (error) {
    copyStatus.textContent = "복사에 실패했습니다. 브라우저의 클립보드 권한을 확인해 주세요.";
  }
}

copyEstimateButton.addEventListener("click", copyRequestText);
copyEstimateButton.addEventListener("click", copyRequestText);

function closeCommercialPopup() {
  const dialog = document.getElementById("commercialInquiryDialog");
  if (dialog) {
    dialog.removeAttribute("open");
    dialog.style.display = "none";
  }
  const backdrop = document.getElementById("customCommercialBackdrop");
  if (backdrop) {
    backdrop.style.display = "none";
  }
}

// '확인' 버튼 또는 어두운 배경 클릭 시 무조건 닫히도록 강제 연결
document.addEventListener("click", (e) => {
  if (e.target.closest("#closeCommercialDialog") || e.target.id === "customCommercialBackdrop") {
    closeCommercialPopup();
  }
});



/* 첫 화면 초기화 */
updateQuantityDisplay();
renderGallery();
runAutoplay();
calculatePrice();
selectType("bust");
selectPriceMode("personal");

/* =========================================================
   7. 추가 인터랙션: 로딩 화면 / 우측 따라다니는 메뉴
   기존 갤러리·확대 보기·타입 선택·가격 계산 기능은 유지합니다.
   ========================================================= */

/* 로딩 화면: 실제 이미지 대신 빈 강아지 슬롯이 진행률을 따라 이동합니다. */
(() => {
  const loader = document.getElementById("pageLoader");
  const stage = document.getElementById("loaderStage");
  const dogSlot = document.getElementById("loaderDog");
  const progressBar = document.getElementById("loaderProgress");

  if (!loader || !stage || !dogSlot || !progressBar) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const startedAt = performance.now();
  let progress = 0;
  let loaded = false;
  let animationFrame = 0;

  function updateProgress(value) {
    progress = Math.max(0, Math.min(100, value));
    progressBar.style.width = `${progress}%`;

    const travel = Math.max(0, stage.clientWidth - dogSlot.offsetWidth);
    const x = Math.max(0, Math.min(travel, (travel * progress) / 100));
    dogSlot.style.setProperty("--dog-x", `${x}px`);
  }

  function animateProgress() {
    if (loaded) return;
    const elapsed = performance.now() - startedAt;
    const simulatedProgress = Math.min(92, 10 + 82 * (1 - Math.exp(-elapsed / 1350)));
    updateProgress(Math.max(progress, simulatedProgress));
    animationFrame = window.requestAnimationFrame(animateProgress);
  }

  function hideLoader() {
    if (loaded) return;
    loaded = true;
    window.cancelAnimationFrame(animationFrame);

    const minimumDuration = 550;
    const remaining = Math.max(0, minimumDuration - (performance.now() - startedAt));

    window.setTimeout(() => {
      updateProgress(100);
      window.setTimeout(() => {
        loader.classList.add("is-hidden");
        loader.setAttribute("aria-hidden", "true");
      }, reducedMotion ? 0 : 180);
    }, remaining);
  }

  if (document.readyState === "complete") {
    hideLoader();
  } else {
    animationFrame = window.requestAnimationFrame(animateProgress);
    window.addEventListener("load", hideLoader, { once: true });
    // 네트워크가 응답하지 않는 경우 로딩 화면이 영원히 남지 않도록 하는 안전장치
    window.setTimeout(hideLoader, 12000);
  }

  window.addEventListener("resize", () => updateProgress(progress), { passive: true });
})();

/* 메뉴 및 스크롤 등장 처리
   iframe 단독 삽입 모드에서는 Artmug 바깥 페이지의 스크롤을 관찰할 수 없으므로
   섹션을 숨긴 상태로 두지 않고 모두 표시합니다. 단독 접속 시에는 기존 등장 효과를 유지합니다. */
(() => {
  const nav = document.getElementById("sideNav");
  if (!nav) return;

  const links = Array.from(nav.querySelectorAll("[data-side-link]"));
  const targets = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);
  const isEmbedded = window.self !== window.top;

  nav.classList.add("is-visible");
  nav.setAttribute("aria-hidden", "false");
  nav.inert = false;
  document.body.classList.add("has-side-nav");

  function setActive(index) {
    const safeIndex = Math.max(0, Math.min(index, links.length - 1));
    links.forEach((link, linkIndex) => {
      const active = linkIndex === safeIndex;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  if (isEmbedded) {
    document.body.classList.add("is-artmug-embed");
    nav.classList.add("is-embedded-nav");
    // 부모 페이지 스크롤은 교차 출처 iframe 내부에서 관찰할 수 없어
    // 임베드 상태에서는 콘텐츠가 항상 보이도록 처리합니다.
    document.querySelectorAll("[data-nav-section]").forEach((target) => {
      target.classList.remove("scroll-reveal");
      target.classList.add("is-revealed");
    });
    links.forEach((link, index) => {
      link.addEventListener("click", () => setActive(index));
    });
    return;
  }

  // 단독 홈페이지로 열었을 때는 기존 오른쪽 고정 메뉴와 스크롤 등장 효과를 사용합니다.
  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver((entries) => {
      const visibleEntries = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (!visibleEntries.length) return;
      const activeIndex = targets.indexOf(visibleEntries[0].target);
      if (activeIndex >= 0) setActive(activeIndex);
    }, {
      root: null,
      rootMargin: "-30% 0px -55% 0px",
      threshold: [0, 0.15, 0.35, 0.6]
    });
    targets.forEach((target) => navObserver.observe(target));

    const revealTargets = Array.from(document.querySelectorAll("[data-nav-section]"));
    revealTargets.forEach((target) => target.classList.add("scroll-reveal"));
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      });
    }, {
      root: null,
      rootMargin: "0px 0px -8% 0px",
      threshold: 0.06
    });
    revealTargets.forEach((target) => revealObserver.observe(target));
  } else {
    targets.forEach((target, index) => {
      if (target.getBoundingClientRect().top < window.innerHeight * 0.7) setActive(index);
    });
    document.querySelectorAll("[data-nav-section]").forEach((target) => target.classList.add("is-revealed"));
  }

  links.forEach((link, index) => {
    link.addEventListener("click", () => setActive(index));
  });
})();

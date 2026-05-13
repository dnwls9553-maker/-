'use strict';

// ===== PARTICLES =====
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const count = 40;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      --dur: ${6 + Math.random() * 10}s;
      --delay: ${Math.random() * 10}s;
      width: ${1 + Math.random() * 3}px;
      height: ${1 + Math.random() * 3}px;
      opacity: 0;
    `;
    container.appendChild(p);
  }
}

// ===== SEARCH =====
const AI_RESPONSES = {
  default: [
    "Neural X AI가 웹 전체를 분석한 결과를 정리했습니다.\n\n이 주제와 관련하여 수백만 개의 소스를 검토했습니다. 가장 신뢰할 수 있는 정보를 바탕으로 답변을 구성했으며, 최신 데이터를 포함하고 있습니다.\n\n더 구체적인 질문이 있으시면 이어서 질문해 주세요.",
    "웹 전체에서 관련 정보를 수집하고 AI가 분석한 결과입니다.\n\n다양한 관점과 최신 연구 자료를 종합하여 가장 정확한 답변을 제공해 드립니다. 추가적인 세부 사항이 필요하시면 말씀해 주세요.",
  ],
  ai: "Neural X AI의 분석 결과:\n\n현재 AI 기술은 급격하게 발전하고 있습니다. GPT-4, Claude, Gemini 등 대형 언어 모델이 다양한 산업에 적용되고 있으며, 특히 검색, 코딩, 창작 분야에서 혁신적인 변화를 이끌고 있습니다.\n\n2024년 기준, AI 시장 규모는 약 1,500억 달러로 추정되며, 2030년까지 연평균 37.3% 성장이 예상됩니다.",
  코딩: "Neural X AI 코드 분석:\n\n```python\ndef hello_world():\n    print('Hello, Neural X AI!')\n    return 'Success'\n```\n\n코딩 관련 질문이군요! 위와 같은 예시 코드를 참고하시고, 구체적인 언어나 문제를 말씀해 주시면 더 자세한 도움을 드릴 수 있습니다.",
  번역: "번역 서비스:\n\nNeural X AI는 100개 이상의 언어를 지원합니다. 번역하고 싶은 텍스트를 입력해 주세요.\n\n예시: '안녕하세요' → 'Hello' (영어), 'こんにちは' (일본어), '你好' (중국어)",
  데이터: "데이터 분석 결과:\n\nNeural X AI는 CSV, Excel, JSON 등 다양한 형식의 데이터를 분석할 수 있습니다. 데이터를 업로드하거나 분석하고 싶은 내용을 설명해 주세요.\n\nPremium 플랜에서는 실시간 데이터 시각화 기능도 제공됩니다.",
};

const SOURCES = [
  'Wikipedia', 'ArXiv.org', 'TechCrunch', 'Nature.com',
  'GitHub', 'Stack Overflow', 'Google Scholar', 'Reuters',
  'MIT News', 'OpenAI Blog',
];

function getRandomSources() {
  const shuffled = SOURCES.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 3 + Math.floor(Math.random() * 3));
}

function getResponse(query) {
  const q = query.toLowerCase();
  if (q.includes('ai') || q.includes('인공지능') || q.includes('뉴스')) return AI_RESPONSES.ai;
  if (q.includes('코딩') || q.includes('code') || q.includes('코드') || q.includes('프로그래밍')) return AI_RESPONSES.코딩;
  if (q.includes('번역') || q.includes('translate')) return AI_RESPONSES.번역;
  if (q.includes('데이터') || q.includes('data') || q.includes('분석')) return AI_RESPONSES.데이터;
  return AI_RESPONSES.default[Math.floor(Math.random() * AI_RESPONSES.default.length)];
}

function typeWriter(element, text, speed = 18) {
  return new Promise((resolve) => {
    let i = 0;
    const cursor = document.createElement('span');
    cursor.className = 'typing-cursor';
    element.innerHTML = '';
    element.appendChild(cursor);

    const interval = setInterval(() => {
      if (i < text.length) {
        cursor.insertAdjacentText('beforebegin', text[i]);
        i++;
      } else {
        clearInterval(interval);
        cursor.remove();
        resolve();
      }
    }, speed);
  });
}

async function handleSearch() {
  const input = document.getElementById('searchInput');
  const query = input.value.trim();
  if (!query) {
    input.focus();
    input.classList.add('shake');
    setTimeout(() => input.classList.remove('shake'), 400);
    return;
  }

  const container = document.getElementById('responseContainer');
  const body = document.getElementById('responseBody');
  const sources = document.getElementById('responseSources');
  const btn = document.getElementById('searchBtn');

  btn.style.opacity = '0.5';
  btn.style.pointerEvents = 'none';

  container.style.display = 'block';
  body.innerHTML = '<span class="typing-cursor"></span>';
  sources.innerHTML = '';

  container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  await new Promise(r => setTimeout(r, 300));
  const response = getResponse(query);
  await typeWriter(body, response, 14);

  const srcs = getRandomSources();
  srcs.forEach(src => {
    const chip = document.createElement('div');
    chip.className = 'source-chip';
    chip.innerHTML = `<span class="source-dot"></span>${src}`;
    sources.appendChild(chip);
  });

  btn.style.opacity = '';
  btn.style.pointerEvents = '';
}

function setSearch(text) {
  const input = document.getElementById('searchInput');
  if (input) {
    input.value = text;
    input.focus();
  }
}

// Enter key
document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('searchInput');
  if (input) {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleSearch();
    });
  }
  initParticles();
});

// ===== BILLING TOGGLE =====
let isYearly = false;
const basePrices = { basic: 15, premium: 50 };

function toggleBilling() {
  isYearly = !isYearly;
  const sw = document.getElementById('toggleSwitch');
  const monthlyLabel = document.getElementById('monthlyLabel');
  const yearlyLabel = document.getElementById('yearlyLabel');
  const basicEl = document.getElementById('basicPrice');
  const premiumEl = document.getElementById('premiumPrice');

  if (!sw) return;

  sw.classList.toggle('on', isYearly);
  monthlyLabel?.classList.toggle('active', !isYearly);
  yearlyLabel?.classList.toggle('active', isYearly);

  if (basicEl) {
    const price = isYearly
      ? Math.round(basePrices.basic * 0.8)
      : basePrices.basic;
    animateNumber(basicEl, price);
  }

  if (premiumEl) {
    const price = isYearly
      ? Math.round(basePrices.premium * 0.8)
      : basePrices.premium;
    animateNumber(premiumEl, price);
  }
}

function animateNumber(el, target) {
  const start = parseInt(el.textContent);
  const diff = target - start;
  const duration = 400;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(start + diff * eased);
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

// ===== FAQ =====
function toggleFaq(item) {
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// ===== MODAL =====
function openModal(plan) {
  const overlay = document.getElementById('modalOverlay');
  const title = document.getElementById('modalTitle');
  const subtitle = document.getElementById('modalSubtitle');
  const btn = document.getElementById('modalPayBtn');

  if (!overlay) return;

  const isPremium = plan === 'premium';
  const price = isYearly
    ? Math.round(basePrices[plan] * 0.8)
    : basePrices[plan];

  title.textContent = isPremium ? 'Premium 플랜 시작' : 'Basic 플랜 시작';
  subtitle.textContent = `월 $${price} · ${isYearly ? '연간 결제' : '월간 결제'} · 언제든지 취소 가능`;
  btn.textContent = `$${price}/월 결제하기`;
  btn.className = `modal-pay-btn${isPremium ? ' premium' : ''}`;

  overlay.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const overlay = document.getElementById('modalOverlay');
  if (overlay) {
    overlay.classList.remove('show');
    document.body.style.overflow = '';
  }
}

function handlePayment(e) {
  e.preventDefault();
  const btn = document.getElementById('modalPayBtn');
  btn.textContent = '처리 중...';
  btn.disabled = true;

  setTimeout(() => {
    closeModal();
    showToast('결제가 완료되었습니다! Neural X AI에 오신 것을 환영합니다 🎉');
    btn.disabled = false;
  }, 1800);
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  if (!toast) return;
  toastMsg.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

function formatCard(input) {
  let v = input.value.replace(/\D/g, '');
  let formatted = v.match(/.{1,4}/g)?.join(' ') || v;
  input.value = formatted;
}

// Escape key closes modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

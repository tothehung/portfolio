/* ==================================================== */
/* 1. THEME TOGGLE (Dark/Light Mode)                    */
/* ==================================================== */
const themeBtn = document.getElementById('theme-toggle');
const body = document.body;

if (localStorage.getItem('theme') === 'light') {
  body.classList.add('light-mode');
}

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    if (body.classList.contains('light-mode')) {
      localStorage.setItem('theme', 'light');
    } else {
      localStorage.setItem('theme', 'dark');
    }
  });
}

/* ==================================================== */
/* 2. CUSTOM CURSOR & MAGNETIC BUTTONS                  */
/* ==================================================== */
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; 
  my = e.clientY;
  if(cursor) {
    cursor.style.left = mx - 4 + 'px';
    cursor.style.top = my - 4 + 'px';
  }
});

function animateRing() {
  rx += (mx - rx - 16) * 0.12;
  ry += (my - ry - 16) * 0.12;
  if(ring) {
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
  }
  requestAnimationFrame(animateRing);
}
animateRing();

document.querySelectorAll('a, button, .skill-tag, .project-card, .stat-card, input, textarea').forEach(el => {
  el.addEventListener('mouseenter', () => ring && ring.classList.add('hovering'));
  el.addEventListener('mouseleave', () => ring && ring.classList.remove('hovering'));
});

// Nút bấm từ tính (Magnetic Buttons)
const magneticButtons = document.querySelectorAll('.btn-primary, .btn-outline');
magneticButtons.forEach((btn) => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = `translate(0px, 0px)`;
  });
});

/* ==================================================== */
/* 3. CANVAS PARTICLES BACKGROUND                       */
/* ==================================================== */
const canvas = document.getElementById('bg-canvas');
let ctx = null, W, H, particles = [];

if (canvas) {
  ctx = canvas.getContext('2d');
  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.size = Math.random() * 1.5 + 0.5;
      this.alpha = Math.random() * 0.5 + 0.1;
      this.type = Math.random() > 0.7 ? 'square' : 'circle';
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.globalAlpha = this.alpha;
      ctx.fillStyle = Math.random() > 0.8 ? '#00ff88' : '#00e5ff';
      if (this.type === 'square') {
        ctx.fillRect(this.x, this.y, this.size, this.size);
      } else {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  for (let i = 0; i < 120; i++) particles.push(new Particle());

  function drawGrid() {
    ctx.globalAlpha = 0.03;
    ctx.strokeStyle = '#00e5ff';
    ctx.lineWidth = 0.5;
    const gs = 80;
    for (let x = 0; x < W; x += gs) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 0; y < H; y += gs) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
  }

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 100) {
          ctx.globalAlpha = (1 - dist/100) * 0.08;
          ctx.strokeStyle = '#00e5ff';
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function animateCanvas() {
    ctx.clearRect(0, 0, W, H);
    drawGrid();
    drawConnections();
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animateCanvas);
  }
  animateCanvas();
}

/* ==================================================== */
/* 4. TYPING EFFECT (HERO SECTION)                      */
/* ==================================================== */
const phrases = [
  'Backend Architect',
  'Smart Contract Auditor',
  'IoT Systems Builder',
  'Go & Java Developer',
  'Security Researcher'
];
let pi = 0, ci = 0, deleting = false;
const typingEl = document.getElementById('typing-text');

function typeLoop() {
  if (!typingEl) return;
  const current = phrases[pi];
  if (!deleting) {
    typingEl.textContent = current.slice(0, ci++);
    if (ci > current.length) { deleting = true; setTimeout(typeLoop, 1800); return; }
  } else {
    typingEl.textContent = current.slice(0, ci--);
    if (ci < 0) { deleting = false; pi = (pi+1) % phrases.length; ci = 0; }
  }
  setTimeout(typeLoop, deleting ? 40 : 80);
}
typeLoop();

/* ==================================================== */
/* 5. SCROLL REVEAL & NAV BAR                           */
/* ==================================================== */
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.1 });
revealEls.forEach(el => observer.observe(el));

const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (navbar) {
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  }
});

/* ==================================================== */
/* 6. STAT COUNTER ANIMATION                            */
/* ==================================================== */
function animateCounter(el, target) {
  if (target === '∞' || target === '+∞') { el.textContent = target; return; }
  const num = parseInt(target);
  const suffix = target.replace(/\d/g, '');
  let count = 0;
  const step = Math.ceil(num / 30);
  const interval = setInterval(() => {
    count = Math.min(count + step, num);
    el.textContent = count + suffix;
    if (count >= num) clearInterval(interval);
  }, 40);
}

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const nums = e.target.querySelectorAll('.stat-number');
      nums.forEach(n => { const v = n.textContent; n.textContent = '0'; animateCounter(n, v); });
      statObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });

const statSection = document.querySelector('.stat-grid');
if (statSection) statObserver.observe(statSection);

/* ==================================================== */
/* 7. 3D TILT EFFECT FOR PROJECT CARDS                  */
/* ==================================================== */
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  });

  card.addEventListener('mouseenter', () => {
    card.style.transition = 'none';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transition = 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    card.style.transform = `rotateX(0deg) rotateY(0deg) translateY(0px)`;
  });
});

/* ==================================================== */
/* 8. CONTACT FORM GMAIL MAILTO REDIRECT                */
/* ==================================================== */
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault(); 
    
    const name = document.getElementById('sender-name').value;
    const email = document.getElementById('sender-email').value;
    const message = document.getElementById('sender-message').value;

    const targetEmail = "tothehung2204@gmail.com";
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const emailBody = `Hello Hưng,\n\nYou have a new message from your portfolio.\n\nFrom: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    const encodedBody = encodeURIComponent(emailBody);

    window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${encodedBody}`;
    contactForm.reset();
  });
}

/* ==================================================== */
/* 9. CIPHER TEXT REVEAL EFFECT (HACKER TEXT)           */
/* ==================================================== */
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";
const cipherElements = document.querySelectorAll('.cipher-text');

const cipherObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      let iterations = 0;
      const originalText = el.dataset.value;
      
      if(el.dataset.animating === "true") return;
      el.dataset.animating = "true";

      const interval = setInterval(() => {
        el.innerText = originalText
          .split("")
          .map((letter, index) => {
            if(index < iterations) {
              return originalText[index];
            }
            return letters[Math.floor(Math.random() * 26)];
          })
          .join("");
        
        if(iterations >= originalText.length){
          clearInterval(interval);
          el.dataset.animating = "false";
        }
        iterations += 1 / 3; 
      }, 30);
      
      cipherObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

cipherElements.forEach(el => cipherObserver.observe(el));

/* ==================================================== */
/* 10. SYSTEM BOOT, GREETING (CAT) & KONAMI CODE        */
/* ==================================================== */

// Các biến trạng thái
let isBooting = true;
let isGreetingOpen = false;
let logIndex = 0;
let konamiPosition = 0;
const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

// Các phần tử DOM
const bootScreen = document.getElementById('boot-screen');
const bootText = document.getElementById('boot-text');
const greetingTerminal = document.getElementById('greeting-terminal');
const greetingBody = document.getElementById('greeting-body');

// ĐÂY CHÍNH LÀ CON MÈO CỦA BẠN (ĐƯỢC GIỮ NGUYÊN)
const cuteCatArt = `
      |\\      /|
      | \\____/ |
      |  ^  ^  |  ~ Meow!
      |   ww   |
      (o)____(o)
`;

const helloContent = `
[SYSTEM]: HELLO WORLD!
[SYSTEM]: Connection established.
${cuteCatArt}
[SYSTEM]: Welcome, Thế Hưng.
[SYSTEM]: Press ANY KEY to close this terminal.
`;

const bootLogs = [
  "Initializing WSL kernel environment...",
  "Mounting volume /dev/sda1 [OK]",
  "Establishing Micro:bit serial connection... [OK]",
  "Connecting to Ethereum Sepolia Testnet... [OK]",
  "System boot complete."
];

// Hàm Bỏ qua Boot
function skipBoot() {
  if (bootScreen) {
    bootScreen.style.opacity = '0';
    setTimeout(() => {
      bootScreen.remove();
      isBooting = false;
    }, 600);
  }
}

// Hàm Chạy Terminal Chào mừng (Hello Cat)
function launchGreeting() {
  if (!greetingTerminal) return;
  isGreetingOpen = true;
  greetingTerminal.classList.add('active');
  if(greetingBody) greetingBody.textContent = ""; 
  
  let i = 0;
  function typeGreeting() {
    if (i < helloContent.length && isGreetingOpen) {
      greetingBody.textContent += helloContent.charAt(i);
      i++;
      setTimeout(typeGreeting, 5);
    }
  }
  setTimeout(typeGreeting, 300);
}

// Hàm Đóng Terminal Chào mừng
function closeGreeting() {
  if (greetingTerminal) {
    greetingTerminal.classList.remove('active');
    isGreetingOpen = false;
  }
}

// Hàm Kích hoạt Matrix Mode
function activateMatrixMode() {
  document.body.classList.toggle('matrix-mode');
  if (!isGreetingOpen && greetingTerminal && greetingBody) {
    isGreetingOpen = true;
    greetingTerminal.classList.add('active');
    greetingBody.textContent = "\n[SYSTEM BREACH DETECTED]\n[OVERRIDING PROTOCOLS]\n\nWake up, Neo...\nThe Matrix has you.\n\nFollow the white rabbit.";
  }
}

// Lắng nghe toàn bộ sự kiện bàn phím
document.addEventListener('keydown', (e) => {
  // Bỏ qua nếu người dùng đang nhập liệu vào form liên hệ
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

  const key = e.key;

  // 1. Đang chạy Boot -> Bấm phím bất kỳ sẽ nhảy qua luôn
  if (isBooting) {
    skipBoot();
    return;
  }

  // 2. Terminal đang mở -> Bấm phím bất kỳ sẽ đóng lại
  if (isGreetingOpen) {
    closeGreeting();
    return;
  }

  // 3. Phím 'h' hoặc 'H' -> Mở con mèo
  if (key.toLowerCase() === 'h') {
    launchGreeting();
    return;
  }

  // 4. Konami Code Tracker
  if (key === konamiCode[konamiPosition]) {
    konamiPosition++;
    if (konamiPosition === konamiCode.length) {
      activateMatrixMode();
      konamiPosition = 0; // Reset
    }
  } else {
    konamiPosition = 0; // Gõ sai thì reset chuỗi
  }
});

// Chạy Boot tự động lần đầu
function runBoot() {
  if (logIndex < bootLogs.length && isBooting) {
    const line = document.createElement('div');
    line.className = 'boot-line';
    line.textContent = `> ${bootLogs[logIndex]}`;
    if(bootText) bootText.appendChild(line);
    logIndex++;
    setTimeout(runBoot, Math.random() * 200 + 100);
  } else if (isBooting) {
    setTimeout(skipBoot, 800);
  }
}

// Kiểm tra Session để Boot 1 lần duy nhất
if (!sessionStorage.getItem('systemBooted')) {
  sessionStorage.setItem('systemBooted', 'true');
  runBoot();
} else {
  isBooting = false;
  if (bootScreen) bootScreen.remove();
}

// Nút X màu đỏ trên Terminal để đóng bằng chuột
const closeMacBtn = document.querySelector('.mac-btn.close');
if(closeMacBtn) {
  closeMacBtn.addEventListener('click', closeGreeting);
}
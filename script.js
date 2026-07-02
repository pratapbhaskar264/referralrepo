// ===== Terminal boot sequence =====
const lines = [
  { text: "$ establishing_connection --peer=you", cls: "" },
  { text: "handshake_protocol: initiating...", cls: "" },
  { text: "exchanging keys... done", cls: "" },
  { text: "auth: bhaskar_pratap ... verified", cls: "ok" },
  { text: "loading profile: backend_developer.json", cls: "" },
  { text: "status: 200 OK — connection established", cls: "ok" },
  { text: "note: 1 referral request pending", cls: "warn" },
];

const termBody = document.getElementById("terminal-body");
const heroContent = document.getElementById("hero-content");

function typeLine(lineObj, container, onDone) {
  const el = document.createElement("div");
  el.className = "term-line";
  container.appendChild(el);
  let i = 0;
  const speed = 18;

  function step() {
    if (i <= lineObj.text.length) {
      const shown = lineObj.text.slice(0, i);
      el.innerHTML = lineObj.cls
        ? `<span class="${lineObj.cls}">${shown}</span>`
        : shown;
      i++;
      setTimeout(step, speed);
    } else {
      onDone();
    }
  }
  step();
}

function runBoot(index) {
  if (index >= lines.length) {
    const cursor = document.createElement("span");
    cursor.className = "term-cursor";
    termBody.appendChild(cursor);
    heroContent.classList.add("visible");
    return;
  }
  typeLine(lines[index], termBody, () => {
    setTimeout(() => runBoot(index + 1), 120);
  });
}

if (termBody) {
  setTimeout(() => runBoot(0), 300);
}

// ===== Network node canvas background (nods to PeerLink) =====
const canvas = document.getElementById("net-canvas");
const ctx = canvas.getContext("2d");
let w, h, nodes;
const NODE_COUNT = 42;
const LINK_DIST = 140;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = Math.max(window.innerHeight, document.body.scrollHeight);
}

function initNodes() {
  nodes = Array.from({ length: NODE_COUNT }, () => ({
    x: Math.random() * w,
    y: Math.random() * Math.min(h, window.innerHeight),
    vx: (Math.random() - 0.5) * 0.25,
    vy: (Math.random() - 0.5) * 0.25,
  }));
}

function draw() {
  ctx.clearRect(0, 0, w, h);
  const viewH = window.innerHeight;

  for (const n of nodes) {
    n.x += n.vx;
    n.y += n.vy;
    if (n.x < 0 || n.x > w) n.vx *= -1;
    if (n.y < 0 || n.y > viewH) n.vy *= -1;
  }

  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < LINK_DIST) {
        ctx.strokeStyle = `rgba(79, 209, 197, ${0.12 * (1 - d / LINK_DIST)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
  }

  for (const n of nodes) {
    ctx.fillStyle = "rgba(79, 209, 197, 0.55)";
    ctx.beginPath();
    ctx.arc(n.x, n.y, 1.6, 0, Math.PI * 2);
    ctx.fill();
  }

  if (!reduceMotion) requestAnimationFrame(draw);
}

if (canvas) {
  resize();
  initNodes();
  draw();
  window.addEventListener("resize", () => {
    resize();
  });
}

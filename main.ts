import { startGame } from "./vendor/makefun-game.ts";

const FACES = ["🏮","🎐","🧧","🪭","🎏","🏯","🌕","⭐"];
const TIME_LIMIT = 90;

function rng(seed: number) {
  let a = seed >>> 0 || 1;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

startGame({
  title: "Lantern Pairs",
  instructions: "Flip two cards at a time and match all 8 lantern pairs before the 90-second timer runs out. Fewer moves and more time left means a higher score.",
  start(container: HTMLElement, ctx: { seed: number; onFinish: (score: number) => void }) {
    const rand = rng(ctx.seed);
    const deck = [...FACES, ...FACES];
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    let moves = 0, matched = 0, left = TIME_LIMIT, done = false;
    let first: HTMLButtonElement | null = null, lock = false;
    container.innerHTML = "";
    const style = document.createElement("style");
    style.textContent = ".lp{font-family:system-ui,sans-serif;text-align:center;padding:16px}.lp-grid{display:grid;grid-template-columns:repeat(4,72px);gap:10px;justify-content:center;margin:16px auto}.lp-card{height:88px;font-size:34px;border-radius:12px;border:2px solid #b45309;background:#7f1d1d;color:#fff;cursor:pointer}.lp-card.open{background:#fff7ed}.lp-card.matched{background:#fef3c7;opacity:.75;cursor:default}";
    container.appendChild(style);
    const wrap = document.createElement("div"); wrap.className = "lp";
    const hud = document.createElement("div");
    const grid = document.createElement("div"); grid.className = "lp-grid";
    const msg = document.createElement("p");
    wrap.append(hud, grid, msg); container.appendChild(wrap);
    const render = () => { hud.textContent = `⏱ ${left}s · Moves ${moves} · Pairs ${matched}/8`; };
    const finish = (won: boolean) => {
      if (done) return; done = true; clearInterval(timer);
      const score = matched * 100 + (won ? left * 5 : 0) - moves * 2;
      msg.textContent = won ? `🎉 You lit every lantern! Score ${score}` : `⏰ Time up — ${matched}/8 pairs. Score ${score}`;
      ctx.onFinish(Math.max(0, score));
    };
    const timer = setInterval(() => { left--; render(); if (left <= 0) finish(false); }, 1000);
    deck.forEach((face) => {
      const card = document.createElement("button");
      card.className = "lp-card"; card.textContent = "🏮";
      card.setAttribute("aria-label", "face-down card");
      card.onclick = () => {
        if (lock || done || card.classList.contains("open") || card.classList.contains("matched")) return;
        card.classList.add("open"); card.textContent = face;
        card.setAttribute("aria-label", face);
        if (!first) { first = card; return; }
        moves++; render();
        const a = first; first = null;
        if (a.textContent === card.textContent) {
          a.classList.add("matched"); card.classList.add("matched");
          matched++; render();
          if (matched === FACES.length) finish(true);
        } else {
          lock = true;
          setTimeout(() => {
            [a, card].forEach((c) => { c.classList.remove("open"); c.textContent = "🏮"; });
            lock = false;
          }, 650);
        }
      };
      grid.appendChild(card);
    });
    render();
  },
});

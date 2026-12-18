// Minimal makefun game entry shim: registers the game, reads the seed
// from the page URL (?seed=...), and reports the final score.
export interface GameContext {
  seed: number;
  onFinish: (score: number) => void;
}
export interface GameDefinition {
  title: string;
  instructions: string;
  start: (container: HTMLElement, ctx: GameContext) => void;
}
export function startGame(game: GameDefinition): void {
  const params = new URLSearchParams(location.search);
  const seed = Number(params.get("seed")) || 1;
  document.title = game.title;
  const root = document.getElementById("app") ?? document.body;
  const heading = document.createElement("h1");
  heading.textContent = game.title;
  const help = document.createElement("p");
  help.textContent = game.instructions;
  const stage = document.createElement("div");
  root.append(heading, help, stage);
  let reported = false;
  game.start(stage, {
    seed,
    onFinish(score: number) {
      if (reported) return;
      reported = true;
      (window as unknown as { __makefunScore?: number }).__makefunScore = score;
      window.parent?.postMessage({ type: "makefun:finish", score }, "*");
    },
  });
}

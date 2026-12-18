// Tiny static server for playing Lantern Pairs locally: node serve.ts
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "game");
const port = Number(process.env.PORT || 8080);

createServer(async (req, res) => {
  const name = req.url === "/" || !req.url ? "index.html" : req.url.replace(/^\//, "");
  try {
    const body = await readFile(join(root, name));
    res.writeHead(200, { "content-type": name.endsWith(".html") ? "text/html; charset=utf-8" : "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("not found");
  }
}).listen(port, () => console.log("Lantern Pairs at http://localhost:" + port));

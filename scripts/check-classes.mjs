import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const bad = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".astro")) {
      const text = readFileSync(p, "utf8");
      const lines = text.split("\n");

      // 1) Frontmatter: arquivo com import ou comentário de tokens precisa abrir e fechar com ---
      const temJs = /^\s*(import\s|\/\/ Tokens)/m.test(text);
      if (temJs) {
        const fences = lines.filter((l) => l.trim() === "---").length;
        if (!text.trimStart().startsWith("---") || fences < 2)
          bad.push(`${p}: frontmatter ausente ou incompleto (abrir e fechar com ---)`);
      }

      // 2) Valores arbitrários de Tailwind e cores soltas
      lines.forEach((line, i) => {
        if (/\b[\w:-]+-\[[^\]]+\]/.test(line) || /#[0-9a-fA-F]{3,8}\b/.test(line))
          bad.push(`${p}:${i + 1}  ${line.trim()}`);
      });

      // 3) Seções precisam usar o wrapper <Section>
      const isento = ["Section.astro", "BotaoWhatsapp.astro"];
      if (p.includes("components") && !isento.includes(name) && !text.includes("<Section"))
        bad.push(`${p}: seção sem <Section> (corpo ausente?)`);
    }
  }
}

walk("src");
if (bad.length) {
  console.error("Problemas encontrados:\n" + bad.join("\n"));
  process.exit(1);
}
console.log("check ok");
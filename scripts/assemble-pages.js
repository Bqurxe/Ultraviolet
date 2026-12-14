import { copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { readdir } from "node:fs/promises";

await rm("_site", { recursive: true, force: true });
await mkdir("_site", { recursive: true });

for (const file of await readdir("dist")) {
	await mkdir("_site/uv", { recursive: true });
	await copyFile(`dist/${file}`, `_site/uv/${file}`);
}

await copyFile("demo/index.html", "_site/index.html");

const configTemplate = await readFile("demo/uv.config.js", "utf8");
await writeFile("_site/uv/uv.config.js", configTemplate);

import { copyFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
copyFileSync(resolve(root, "source-index.html"), resolve(root, "index.html"));

import fs from "node:fs/promises";
import path from "node:path";

export async function getData() {
    try {
        const filePath = path.resolve("data/data.json");
        const dataAsString = await fs.readFile(filePath, "utf8");
        return JSON.parse(dataAsString);
    } catch {
        return {};
    }
}

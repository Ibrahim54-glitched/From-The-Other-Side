import path from "node:path";
import fs from "node:fs/promises";
import { sendResponse } from "./sendResponse.js";
import { getContentType } from "./getContentType.js";

export async function serveStatic(req, res, dir) {
    const publicDir = path.join(dir, "public");

    const url = new URL(req.url, `http://${req.headers.host}`);
    const pathname = url.pathname;

    const resource = pathname === "/" ? "index.html" : pathname;

    const pathToResources = path.join(publicDir, resource);

    const ext = path.extname(pathToResources);

    const contentType = getContentType(ext);
    try {
        const content = await fs.readFile(pathToResources);
        sendResponse(res, 200, contentType, content);
    } catch (err) {
        if (err.code === "ENOENT") {
            const content = await fs.readFile(path.join(publicDir, '404.html'));
            sendResponse(res, 200, 'text/html', content);
        } else {
            sendResponse(res, 500, 'text/html', `<html><h1>Server Error: $[err.code]</h1></html>`)
        }
    }

}

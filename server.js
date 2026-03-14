import http from "node:http";

import { serveStatic } from "./utils/serveStatic.js";
import { handleGet } from "./Handlers/routeHandlers.js";    
import { handlePost } from "./Handlers/routeHandlers.js";
import { sendResponse } from "./utils/sendResponse.js";

const PORT = 8000;

const __dirname = import.meta.dirname;

const server = http.createServer(async (req, res) => {

    if(req.url.startsWith('/api')) {
        if (req.method === 'GET') {
            return await handleGet(res);
        }
        if (req.method === 'POST') {
            return await handlePost(req, res);
        }
    } else if (!req.url.startsWith('/api')) {
        return await serveStatic(req, res, __dirname);
    }
});

server.listen(PORT, () => {console.log(`The Server Is Running On PORT ${PORT}`)});

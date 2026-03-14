import { getData } from "../utils/getData.js";
import { sendResponse } from "../utils/sendResponse.js";
import { parseJsonBody } from "../utils/parseJsonBody.js";
import { addNewSighting } from "../utils/addNewSighting.js";
import { sanitizeInput } from "../utils/sanitizeData.js";
import { sightingEvents } from "../events/sightingEvents.js";

export async function handleGet(res) {
    const data = JSON.stringify(await getData())
    sendResponse(res, 200, "application/json", data);
}

export async function handlePost(req, res) {
    try {
        const parsedBody = await parseJsonBody(req);
        const sanitizedBody = sanitizeInput(parsedBody);
        await addNewSighting(sanitizedBody);

        sightingEvents.emit('sighting-added', sanitizedBody);

        sendResponse(res, 201, 'application/json', JSON.stringify(parsedBody))
    } catch (err) {
        sendResponse(res, 400, 'application/json', JSON.stringify({error: err}))
    }
}

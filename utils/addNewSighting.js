import path from "node:path";
import fs from "node:fs/promises";
import { getData } from "./getData.js";

export async function addNewSighting(newSighting) {
    try {
        const sighting = await getData();
        sighting.push(newSighting);

        const pathJSON = path.join('data', 'data.json')

        const updatedSightings = JSON.stringify(sighting, null, 2);

        fs.writeFile(pathJSON, updatedSightings, (err) => {
            if (err) {
                console.error("Error writing file: ", err);
            } else {
                console.log("Sighting successfully added to the JSON file.")
            }
        });
    } catch (err) {
        console.error(err);
    }
}

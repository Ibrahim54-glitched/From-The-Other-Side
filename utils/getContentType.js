import { lookup } from "mime-types";

export function getContentType(path) {
    return lookup(path) || "application/octet-stream";
}

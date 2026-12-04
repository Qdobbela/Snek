


export function parseBedrag(text) {
    const n = parseFloat(String(text ?? "").trim().replace(",",'.'));

    return Number.isFinite(n) ? n : null;
}

export function parseAanwezigheid(text) {
    const t = String(text ?? "").trim();

    if (t === "") return 0;

    const n = Number(t);
    return Number.isInteger(n) ? n : null;
}
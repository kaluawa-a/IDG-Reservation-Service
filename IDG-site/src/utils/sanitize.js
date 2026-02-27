export const s = (v) => (v == null ? "" : String(v).trim());

export function deepNoNull(x) {
    if (x == null) return "";                           // null or undefined -> ""
    if (Array.isArray(x)) return x.map(deepNoNull);
    if (typeof x === "object") {
        return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, deepNoNull(v)]));
    }   
    return x;                                          // numbers/booleans stay as-is
}

// normalize one tool object to guarantee strings
export function normalizeTool(t = {}) {
    const name = s(t.name || t.toolName);
    //pick any date-like field, keep as "" if absent
    const rawCal = s(t.calibrationDate || t.calibration_date || t?.calibration?.date || t.calibration);
    // keep ISO dates; anything else stays as raw string or ""
    const cal = /^\d{4}-\d{2}-\d{2}/.test(rawCal) ? rawCal : rawCal;
    return {...t, name, calibrationDate: s(cal)};
}

export function formatDate(str = "") {
    if (str ==="") return "";
    const d = new Date(str);
    return Number.isNaN(d.getTime()) ? s(str) : d.toLocaleDateString();
}
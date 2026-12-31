// MOTORE CROMATICO UNIVERSALE (pronto per centinaia di materie e tipologie)
window.ARCHIVIO_PALETTE = (function() {
  const PRESET = {
    "storia": "#E5B84B",
    "storia romana": "#D9A438",
    "storia greca": "#C9962C",
    "filosofia": "#3E7A65",
    "italiano": "#9F3A48",
    "letteratura": "#8B3240",
    "letteratura tedesca": "#7A2E3A",
    "storia dell'arte": "#B88428",
    "diritto": "#2C4C7C",
    "economia": "#2A6F68",
    "fisica": "#2B6A8E",
    "matematica": "#4A4E8A",
    "biologia": "#3B7A4A",
    "chimica": "#2E7460",
    "scienze": "#2F7D78",
    "geografia": "#2C7596",
    "psicologia": "#A33E68",
    "sociologia": "#6F4696",
    "musica": "#64449B",
    "cinema": "#4D3B7D",
    "religioni": "#8C6526",
    "informatica": "#3D4E5E",
    "interdisciplinare": "#3B7A62"
  };

  function hashColor(label) {
    const s = (label || "generale").toLowerCase().trim();
    if (PRESET[s]) return PRESET[s];
    for (const k in PRESET) {
      if (s.includes(k)) return PRESET[k];
    }
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const hue = Math.abs(h) % 360;
    const light = (hue >= 42 && hue <= 72) ? 58 : 38;
    return `hsl(${hue}, 52%, ${light}%)`;
  }

  // Restituisce true per colori chiari (es. giallo oro) che richiedono testo scuro
  function isLightColor(color) {
    if (!color || !color.startsWith("#") || color.length !== 7) return false;
    const r = parseInt(color.slice(1, 3), 16);
    const g = parseInt(color.slice(3, 5), 16);
    const b = parseInt(color.slice(5, 7), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.62;
  }

  return { getColor: hashColor, isLightColor, PRESET };
})();

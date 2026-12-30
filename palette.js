// MOTORE CROMATICO UNIVERSALE (pronto per centinaia di materie e tipologie)
// Assegna colori curati alle discipline principali e calcola automaticamente
// tinte armoniose, leggibili e stampabili per qualsiasi nuova materia aggiunta in futuro.
window.ARCHIVIO_PALETTE = (function() {
  const PRESET = {
    "storia": "#c2410c",
    "storia romana": "#9a3412",
    "storia greca": "#b45309",
    "filosofia": "#1d4ed8",
    "italiano": "#9f1239",
    "letteratura": "#881337",
    "letteratura tedesca": "#7f1d1d",
    "storia dell'arte": "#a16207",
    "diritto": "#1e3a8a",
    "economia": "#0f766e",
    "fisica": "#0369a1",
    "matematica": "#4338ca",
    "biologia": "#15803d",
    "chimica": "#047857",
    "scienze": "#0d9488",
    "geografia": "#0284c7",
    "psicologia": "#be185d",
    "sociologia": "#7e22ce",
    "musica": "#6d28d9",
    "cinema": "#4c1d95",
    "religioni": "#854d0e",
    "informatica": "#334155",
    "interdisciplinare": "#059669"
  };

  function hashColor(label) {
    const s = (label || "generale").toLowerCase().trim();
    if (PRESET[s]) return PRESET[s];
    // Cerca corrispondenza parziale sulle famiglie principali
    for (const k in PRESET) {
      if (s.includes(k)) return PRESET[k];
    }
    // Generatore deterministico HSL per centinaia di nuove materie (contrasto garantito)
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const hue = Math.abs(h) % 360;
    // Evita gialli troppo chiari poco leggibili su sfondo bianco
    const light = (hue >= 42 && hue <= 72) ? 36 : 40;
    return `hsl(${hue}, 68%, ${light}%)`;
  }

  return { getColor: hashColor, PRESET };
})();

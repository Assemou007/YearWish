export const NAME_MAX = 45;
export const SENDER_MAX = 45;
export const NOTE_MAX = 240;

export function cleanName(value) {
  return String(value || "")
    .trim()
    .replace(/\s+/g, " ")
    .slice(0, NAME_MAX);
}

export function cleanSender(value) {
  return String(value || "")
    .trim()
    .replace(/\s+/g, " ")
    .slice(0, SENDER_MAX);
}

export function cleanNote(value) {
  return String(value || "")
    .trim()
    .replace(/\s+/g, " ")
    .slice(0, NOTE_MAX);
}

export function normalizeCard(raw) {
  return {
    name: cleanName(raw?.name ?? raw?.recipient),
    sender: cleanSender(raw?.sender),
    note: cleanNote(raw?.note),
  };
}

export function makeCardLink(card) {
  const url = new URL("/carte", window.location.origin);
  url.searchParams.set("pour", cleanName(card.name));
  const sender = cleanSender(card.sender);
  if (sender) url.searchParams.set("de", sender);
  const note = cleanNote(card.note);
  if (note) url.searchParams.set("note", note);
  return url.toString();
}

export function readCardFromUrl(search = window.location.search) {
  const params = new URLSearchParams(search);
  const raw = params.get("pour");
  if (!raw) return null;
  const name = cleanName(raw);
  return {
    name: name || "toi",
    sender: cleanSender(params.get("de")),
    note: cleanNote(params.get("note")),
  };
}

export function makeWhatsAppLink(card) {
  const link = makeCardLink(card);
  const message = `Un vœu de bonne année pour ${cleanName(card.name)} ✨ Ouvre ta carte : ${link}`;
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

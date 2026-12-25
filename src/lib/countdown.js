// Compte à rebours vers la nouvelle année.

// Si nous sommes en janvier, la nouvelle année est déjà là : pas de compte à rebours.
// Sinon, on compte les jours jusqu'au 1er janvier suivant.
export function getNewYearTarget(now = new Date()) {
  if (now.getMonth() === 0) return null;
  return new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0, 0);
}

export function countdownParts(target, now = new Date()) {
  const total = Math.max(0, target.getTime() - now.getTime());
  const seconds = Math.floor(total / 1000);
  return {
    total,
    days: Math.floor(seconds / 86400),
    hours: Math.floor((seconds % 86400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
  };
}

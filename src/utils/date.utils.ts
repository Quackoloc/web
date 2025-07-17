import {
  differenceInDays,
  differenceInHours,
  differenceInMinutes,
  differenceInSeconds,
  isAfter,
  parseISO,
} from 'date-fns';

// todo: faire les tests

/**
 * Transforme une date au format custom en ISO valide
 * @param dateString - Format: "YYYY-MM-DD HH:mm:ss.sss +HH:mm"
 * @returns Date ISO string
 */
export function normalizeToISOString(dateString: string): string {
  return dateString.replace(' ', 'T').replace(/\.\d+ \+\d{2}:\d{2}$/, 'Z');
}

/**
 * Parse une date custom vers un objet Date
 * @param dateString - Format: "YYYY-MM-DD HH:mm:ss.sss +HH:mm"
 * @returns Date object
 */
export function parseCustomDate(dateString: string): Date {
  const isoString = normalizeToISOString(dateString);
  return parseISO(isoString);
}

/**
 * Calcule le temps restant entre maintenant et une date cible
 * @param targetDate - Date cible
 * @returns Objet avec les unités de temps
 */
export function getTimeComponents(targetDate: Date) {
  const now = new Date();

  if (!isAfter(targetDate, now)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true };
  }

  const days = differenceInDays(targetDate, now);
  const hours = differenceInHours(targetDate, now) % 24;
  const minutes = differenceInMinutes(targetDate, now) % 60;
  const seconds = differenceInSeconds(targetDate, now) % 60;

  //todo: meilleur typage
  return { days, hours, minutes, seconds, isExpired: false };
}

/**
 * Formate le temps restant en string lisible
 * @param targetDate - Date cible
 * @returns String formatée du temps restant
 */
export function formatTimeRemaining(targetDate: Date): string {
  const { days, hours, minutes, seconds, isExpired } = getTimeComponents(targetDate);

  if (isExpired) return "Moins d'une minute";

  if (days > 0) return `${days}j ${hours}h ${minutes}min`;
  if (hours > 0) return `${hours}h ${minutes}min ${seconds}s`;
  if (minutes > 0) return `${minutes}min ${seconds}s`;
  return `${seconds}s`;
}

/**
 * Calcule et formate le temps restant depuis une date string custom
 * @param dateString - Format: "YYYY-MM-DD HH:mm:ss.sss +HH:mm"
 * @returns String formatée du temps restant
 */
export function getFormattedTimeRemaining(dateString: string): string {
  const targetDate = parseCustomDate(dateString);
  return formatTimeRemaining(targetDate);
}

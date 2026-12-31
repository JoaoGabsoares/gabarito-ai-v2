const DEFAULT_TZ = 'America/Sao_Paulo';

export function getTodayIsoDate(timeZone = DEFAULT_TZ): string {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

export function formatTodayPtBr(timeZone = DEFAULT_TZ): string {
  try {
    const raw = new Intl.DateTimeFormat('pt-BR', {
      timeZone,
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(new Date());
    return raw.charAt(0).toUpperCase() + raw.slice(1);
  } catch {
    return new Date().toLocaleDateString('pt-BR');
  }
}

export function formatCurrentMonthPtBr(timeZone = DEFAULT_TZ): string {
  try {
    const raw = new Intl.DateTimeFormat('pt-BR', {
      timeZone,
      month: 'long',
      year: 'numeric'
    }).format(new Date());
    return raw.charAt(0).toUpperCase() + raw.slice(1);
  } catch {
    return 'Mês atual';
  }
}

/**
 * Formats an ISO YYYY-MM-DD calendar date without UTC-3 shift bugs.
 * Uses Temporal.PlainDate when available, falling back to safe UTC noon formatting.
 */
export function formatExamDatePtBr(
  isoDate: string,
  options: Intl.DateTimeFormatOptions = { day: '2-digit', month: 'long', year: 'numeric' }
): string {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate || '11/04/2027';

  const temporal = (globalThis as any).Temporal;
  if (temporal?.PlainDate) {
    try {
      const plain = temporal.PlainDate.from(isoDate);
      return plain.toLocaleString('pt-BR', options);
    } catch {
      // Fallback below
    }
  }

  const [y, m, d] = isoDate.split('-').map(Number);
  const safeDate = new Date(Date.UTC(y, (m || 1) - 1, d || 1, 12, 0, 0));
  return new Intl.DateTimeFormat('pt-BR', { ...options, timeZone: 'UTC' }).format(safeDate);
}

/**
 * Calculates remaining calendar days to target ISO date in Sao Paulo timezone.
 * Uses Temporal when available with timezone-safe PlainDate math fallback.
 */
export function getDaysUntilExam(targetIsoDate: string, timeZone = DEFAULT_TZ): number {
  if (!targetIsoDate || !/^\d{4}-\d{2}-\d{2}$/.test(targetIsoDate)) return 0;

  const temporal = (globalThis as any).Temporal;
  if (temporal?.Now && temporal?.PlainDate) {
    try {
      const today = temporal.Now.zonedDateTimeISO(timeZone).toPlainDate();
      const target = temporal.PlainDate.from(targetIsoDate);
      const dur = today.until(target, { largestUnit: 'day' });
      return Math.max(0, dur.days);
    } catch {
      // Fallback below
    }
  }

  const todayIso = getTodayIsoDate(timeZone);
  const [y1, m1, d1] = todayIso.split('-').map(Number);
  const [y2, m2, d2] = targetIsoDate.split('-').map(Number);
  const utc1 = Date.UTC(y1, (m1 || 1) - 1, d1 || 1);
  const utc2 = Date.UTC(y2, (m2 || 1) - 1, d2 || 1);
  return Math.max(0, Math.round((utc2 - utc1) / (1000 * 60 * 60 * 24)));
}

/**
 * Formats a minute duration cleanly using Intl.DurationFormat when available.
 */
export function formatMinutesPtBr(minutes: number): string {
  const safeMinutes = Math.max(0, Math.round(minutes || 0));
  const hrs = Math.floor(safeMinutes / 60);
  const mins = safeMinutes % 60;

  const intlAny = Intl as any;
  if (intlAny?.DurationFormat) {
    try {
      const fmt = new intlAny.DurationFormat('pt-BR', { style: 'narrow' });
      return fmt.format({ hours: hrs, minutes: mins });
    } catch {
      // Fallback below
    }
  }

  if (hrs > 0 && mins > 0) return `${hrs}h ${mins}min`;
  if (hrs > 0) return `${hrs}h`;
  return `${mins}min`;
}

export function formatHoursPreset(hours?: number): string {
  const h = Number(hours || 4.5);
  if (Math.abs(h - 4.5) < 0.01) return '4h30/dia';
  if (Math.abs(h - Math.round(h)) < 0.01) return `${Math.round(h)}h/dia`;
  return `${h.toString().replace('.', ',')}h/dia`;
}

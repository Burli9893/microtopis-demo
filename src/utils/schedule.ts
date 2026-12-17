export interface DaySchedule {
  key: string;
  label: string;
  hours: string;
  openHour?: number;
  closeHour?: number;
}

export const WEEKLY_SCHEDULE: DaySchedule[] = [
  { key: 'Mon', label: 'Luni', hours: '08:00 – 18:00', openHour: 8, closeHour: 18 },
  { key: 'Tue', label: 'Marți', hours: '08:00 – 18:00', openHour: 8, closeHour: 18 },
  { key: 'Wed', label: 'Miercuri', hours: '08:00 – 18:00', openHour: 8, closeHour: 18 },
  { key: 'Thu', label: 'Joi', hours: '08:00 – 18:00', openHour: 8, closeHour: 18 },
  { key: 'Fri', label: 'Vineri', hours: '08:00 – 18:00', openHour: 8, closeHour: 18 },
  { key: 'Sat', label: 'Sâmbătă', hours: '08:00 – 16:00', openHour: 8, closeHour: 16 },
  { key: 'Sun', label: 'Duminică', hours: 'Închis' },
];

export interface LiveScheduleStatus {
  isOpen: boolean;
  todayKey: string;
  statusLabel: string;
  detailLabel: string;
}

export function getLiveScheduleStatus(now = new Date()): LiveScheduleStatus {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Europe/Bucharest',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(now);

    const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '12');
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

    const dayEntry = WEEKLY_SCHEDULE.find((d) => d.key === weekday) ?? WEEKLY_SCHEDULE[0];

    if (dayEntry.openHour !== undefined && dayEntry.closeHour !== undefined) {
      const curMin = hour * 60 + minute;
      const openMin = dayEntry.openHour * 60;
      const closeMin = dayEntry.closeHour * 60;

      if (curMin >= openMin && curMin < closeMin) {
        return {
          isOpen: true,
          todayKey: dayEntry.key,
          statusLabel: 'Deschis acum',
          detailLabel: `Astăzi până la ${dayEntry.closeHour}:00`,
        };
      }
      if (curMin < openMin) {
        return {
          isOpen: false,
          todayKey: dayEntry.key,
          statusLabel: 'Închis momentan',
          detailLabel: `Deschide azi la 0${dayEntry.openHour}:00`,
        };
      }
    }

    return {
      isOpen: false,
      todayKey: dayEntry.key,
      statusLabel: 'Închis momentan',
      detailLabel: 'L–V 08:00–18:00 · Sâm 08:00–16:00',
    };
  } catch {
    return {
      isOpen: false,
      todayKey: 'Mon',
      statusLabel: 'Program magazin',
      detailLabel: 'L–V 08:00–18:00 · Sâm 08:00–16:00',
    };
  }
}

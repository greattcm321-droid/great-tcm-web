import { useEffect, useState } from 'react';

export type ClinicOpenState = 'open' | 'lunch' | 'closed';

function getHongKongOpenState(now: Date): ClinicOpenState {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Hong_Kong',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const minutesSinceMidnight = hour * 60 + minute;

  // 09:30 (570) - 13:30 (810) & 15:00 (900) - 19:30 (1170)
  if (
    (minutesSinceMidnight >= 570 && minutesSinceMidnight < 810) ||
    (minutesSinceMidnight >= 900 && minutesSinceMidnight < 1170)
  ) {
    return 'open';
  }
  if (minutesSinceMidnight >= 810 && minutesSinceMidnight < 900) {
    return 'lunch';
  }
  return 'closed';
}

export function useClinicOpenStatus(): ClinicOpenState {
  const [status, setStatus] = useState<ClinicOpenState>(() => getHongKongOpenState(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => {
      setStatus(getHongKongOpenState(new Date()));
    }, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return status;
}

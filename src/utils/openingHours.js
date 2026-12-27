// Live opening status for the clinic, computed in the clinic's timezone
// (Asia/Dhaka) from the openingHours config in src/data/data.json.
// Clinic hours: Saturday–Thursday 10 AM – 9 PM, Friday closed.

export function getOpeningStatus(now = new Date(), cfg) {
  const { timeZone, openHour, closeHour, openLabel, closeLabel, closedDay } = cfg;

  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'long',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(now);

  const get = (type) => parts.find((p) => p.type === type)?.value;
  const day = get('weekday');
  const minutes = Number(get('hour')) * 60 + Number(get('minute'));
  const openMinutes = openHour * 60;
  const closeMinutes = closeHour * 60;

  if (day === closedDay) {
    return { isOpen: false, text: `Closed Today · Opens Saturday ${openLabel}` };
  }
  if (minutes < openMinutes) {
    return { isOpen: false, text: `Closed · Opens ${openLabel} today` };
  }
  if (minutes < closeMinutes) {
    return { isOpen: true, text: `Open Now · Closes ${closeLabel}` };
  }
  // After closing: Thursday night rolls over the Friday closure to Saturday.
  if (day === 'Thursday') {
    return { isOpen: false, text: `Closed · Opens Saturday ${openLabel}` };
  }
  return { isOpen: false, text: `Closed · Opens ${openLabel} tomorrow` };
}

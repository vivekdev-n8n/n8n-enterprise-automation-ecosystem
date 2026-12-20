// n8n Code Node: Suggest Open Slots (Conflict-Aware Google Calendar Scheduler)
const events = $input.all().map(i => i.json).filter(e => e.start);
const aiData = $('Normalize AI Output').first().json;
const durationMins = Number($('🟢_CONFIG_HERE').first().json.meetingDurationMins || 30);

const busyRanges = events.map(e => ({
  start: new Date(e.start.dateTime || e.start.date).getTime(),
  end: new Date(e.end.dateTime || e.end.date).getTime()
}));

const slots = [];
const now = new Date();

for (let d = 1; d <= 3 && slots.length < 3; d++) {
  const day = new Date(now);
  day.setDate(now.getDate() + d);
  const weekday = day.getDay();
  if (weekday === 0 || weekday === 6) continue; // Skip weekends

  for (const hour of [10, 14, 16]) {
    if (slots.length >= 3) break;
    const slotStart = new Date(day.getFullYear(), day.getMonth(), day.getDate(), hour, 0, 0);
    const slotEnd = new Date(slotStart.getTime() + durationMins * 60000);

    const hasConflict = busyRanges.some(b => slotStart.getTime() < b.end && slotEnd.getTime() > b.start);
    if (!hasConflict) {
      slots.push(slotStart.toLocaleString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit'
      }));
    }
  }
}

const slotsText = slots.length > 0
  ? `Here are a few available times (${durationMins} mins):\n• ${slots.join('\n• ')}\nPlease let me know which works best for you.`
  : '';

return [{
  json: {
    ...aiData,
    suggested_slots_text: slotsText
  }
}];
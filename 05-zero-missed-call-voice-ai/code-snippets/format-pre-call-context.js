// n8n Code Node: Format Pre-Call Context (Live CRM & Calendar Check)
const cfg = $('🟢_CONFIG_HERE').first().json;
const lead = $('Lookup Caller (Airtable)').first()?.json;
const events = $input.all().map(i => i.json).filter(e => e.start);
const durationMins = Number(cfg.meetingDurationMins || 30);

const nowHour = Number(new Intl.DateTimeFormat('en-US', { hour: 'numeric', hour12: false, timeZone: cfg.businessTimezone || 'Asia/Kolkata' }).format(new Date()));
const isOfficeHours = nowHour >= Number(cfg.officeStartHour || 9) && nowHour < Number(cfg.officeEndHour || 19);

const busy = events.map(e => ({ s: new Date(e.start.dateTime || e.start.date).getTime(), e: new Date(e.end.dateTime || e.end.date).getTime() }));
const slots = [];
const now = new Date();

for (let d = 1; d <= 2 && slots.length < 3; d++) {
  const day = new Date(now); 
  day.setDate(now.getDate() + d);
  for (const hr of [10, 14, 16]) {
    if (slots.length >= 3) break;
    const s = new Date(day.getFullYear(), day.getMonth(), day.getDate(), hr, 0, 0);
    const e = new Date(s.getTime() + durationMins * 60000);
    if (!busy.some(b => s.getTime() < b.e && e.getTime() > b.s)) {
      slots.push({ 
        label: s.toLocaleString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }), 
        start_time: s.toISOString(), 
        end_time: e.toISOString() 
      });
    }
  }
}

const customerName = lead?.Name || lead?.fields?.Name || 'Caller';
const leadScore = lead?.['Lead Score'] || lead?.fields?.['Lead Score'] || 'New';

return [{
  json: {
    is_existing_lead: Boolean(lead && lead.id),
    customer_name: customerName,
    lead_score: leadScore,
    is_office_hours: isOfficeHours,
    available_slots: slots
  }
}];
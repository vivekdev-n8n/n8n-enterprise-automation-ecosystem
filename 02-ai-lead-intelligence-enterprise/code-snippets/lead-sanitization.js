// n8n Code Node: Lead Data Sanitization (Run Once for All Items)
const items = $input.all();
const output = [];

for (const item of items) {
  const rawData = item.json.body?.data || {};
  const contact = rawData.contact || {};
  const fields = contact.fields || {};

  const email = contact.email || '';
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isValidEmail = emailRegex.test(email);

  // Mapping keys to match Airtable column headers (Title Case)
  output.push({
    json: {
      "Name": (fields.first_name || 'Guest').trim().replace(/\b\w/g, l => l.toUpperCase()),
      "Email": email,
      "Phone": (fields.phone_number || '').replace(/[\s\-\(\)]/g, ''),
      "Source": fields.surname || 'Funnel Page',
      "Message": fields.company_name || 'N/A',
      "Status": isValidEmail ? 'New Lead' : 'Invalid Email',
      "Submitted At": new Date().toISOString(),
      "Email Valid": isValidEmail
    }
  });
}

return output;
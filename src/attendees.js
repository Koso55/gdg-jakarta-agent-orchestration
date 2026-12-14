// Issue 02: return unique, normalized emails of confirmed attendees.
export function uniqueAttendees(registrations) {
  const emails = registrations
    .filter(registration => registration.status === 'confirmed')
    .map(registration => registration.email.trim().toLowerCase())
    .filter(email => email !== '');
  return [...new Set(emails)];
}

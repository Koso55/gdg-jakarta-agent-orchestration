// Issue 01: account for confirmed seats, including group registrations.
export function remainingSeats(event) {
  const reserved = event.registrations
    .filter((registration) => registration.status === 'confirmed')
    .reduce((total, registration) => total + registration.seats, 0);
  return Math.max(0, event.capacity - reserved);
}

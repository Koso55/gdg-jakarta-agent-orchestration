// Issue 03: integrate the capacity and attendee helpers after their review.
import { remainingSeats } from './capacity.js';
import { uniqueAttendees } from './attendees.js';

export function buildSummary(event) {
  return {
    eventId: event.id,
    remaining: remainingSeats(event),
    attendeeCount: uniqueAttendees(event.registrations).length,
  };
}

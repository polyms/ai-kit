export function exportTickets(tickets) {
  return tickets.filter((ticket) => ticket.status !== "archived");
}

export default function TicketCard({ ticket }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
      <h3 className="font-semibold">{ticket.subject}</h3>
      <p className="text-sm text-gray-600 line-clamp-2">
        {ticket.description}
      </p>

      <div className="flex justify-between mt-3 text-xs">
        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded">
          {ticket.priority}
        </span>
        <span className="px-2 py-1 bg-gray-100 rounded">
          {ticket.status}
        </span>
      </div>
    </div>
  );
}

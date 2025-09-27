import React from 'react';
import cardCalendar from "../../assets/ri_calendar-line.png";

const TicketCard = ({ tickets, onAddTask }) => {
  return tickets.map((ticket) => {
    // Determine badge classes based on ticket status 
    const statusBadgeClass =
      ticket.status === "Open"
        ? "badge-soft badge-success"
        : ticket.status === "In Progress"
        ? "badge-soft badge-warning"
        : ticket.status === "Pending"
        ? "badge-soft badge-error"
        : "badge-soft badge-success";

    const statusCircleClass =
      ticket.status === "Open"
        ? "bg-success"
        : ticket.status === "In Progress"
        ? "bg-warning"
        : ticket.status === "Pending"
        ? "bg-error"
        : "bg-success";

    // Determine priority text color 
    const priorityClass =
      ticket.priority === "High"
        ? "text-error"
        : ticket.priority === "Medium"
        ? "text-warning"
        : ticket.priority === "Low"
        ? "text-success"
        : "";

    return (
      <div
        key={ticket.id}
        onClick={() => onAddTask(ticket)}
        className="card bg-base-100 col-span-12 md:col-span-6 cursor-pointer"
      >
        <div className="card-body">
          {/* Header: title and status */} 
          <div className="flex justify-between items-center">
            <h2 className="card-title text-lg">{ticket.title}</h2>
            <div className={`card-status badge ${statusBadgeClass}`}>
              <span className={`card-status-circle w-4 h-4 rounded-full ${statusCircleClass}`}></span>
              {ticket.status}
            </div>
          </div>

          {/* Description */} 
          <p className="description text-sm">{ticket.description}</p>

          {/* Footer: ticket ID, priority, customer, createdAt */} 
          <div className="flex justify-between items-center text-[12px] md:text-[9px] lg:text-sm mt-2">
            <div className="flex gap-2 items-center text-[#F83044]">
              <span className="text-[#627382]">
                #<span className="card-id">{ticket.id}</span>
              </span>
              <span className={`card-priority uppercase ${priorityClass}`}>
                {ticket.priority}
              </span>
            </div>
            <div className="flex gap-2 items-center text-[#627382]">
              <span className="customer">{ticket.customer}</span>
              <div className="flex gap-1 items-center">
                <img className="w-4" src={cardCalendar} alt="Card Calendar" />
                <span className="createdAt">{ticket.createdAt}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  });
};

export default TicketCard;

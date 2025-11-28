import React, { useState, useCallback } from "react";

const EventCard = React.memo(function EventCard({ event, onBook }) {
  console.log(`🔄 Rendering EventCard: ${event.name}`);

  return (
    <div style={{ border: "1px solid #999", padding: "10px", marginBottom: "10px" }}>
      <h3>{event.name}</h3>
      <p>Date: {event.date}</p>
      <button onClick={() => onBook(event.id)}>Book Event</button>
    </div>
  );
});

function App() {
  const [bookedEventId, setBookedEventId] = useState(null);
  const [counter, setCounter] = useState(0);

  const events = [
    { id: 1, name: "Tech Conference", date: "2025-12-10" },
    { id: 2, name: "Music Festival", date: "2025-12-15" },
    { id: 3, name: "Art Expo", date: "2025-12-20" },
  ];

  const handleBook = useCallback((id) => {
    console.log("📩 Booking Event ID:", id);
    setBookedEventId(id);
  }, []);

  console.log("🏠 Rendering App");

  return (
    <div style={{ padding: "50px" }}>
      <h2>Event Booking Portal</h2>

      <button onClick={() => setCounter(counter + 1)}>
        Re-render Parent ({counter})
      </button>

      <p>
        {bookedEventId ? `✅ Booked Event ID: ${bookedEventId}` : "No event booked"}
      </p>

      <hr />

      {events.map(event => (
        <EventCard key={event.id} event={event} onBook={handleBook} />
      ))}
    </div>
  );
}

export default App;

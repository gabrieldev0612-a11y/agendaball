export default function TimeSlotCard({ time, status, title, price }) {
  if (status === "booked") {
    return (
      <div className="bg-zinc-200 p-6 rounded-xl flex justify-between">
        <span>{time}</span>
        <span className="text-red-500">Booked</span>
      </div>
    );
  }

  if (status === "featured") {
    return (
      <div className="bg-emerald-600 text-white p-6 rounded-xl flex justify-between">
        <span>{time}</span>
        <button className="bg-white text-emerald-600 px-4 py-2 rounded-full">
          Book Now
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-xl flex justify-between shadow">
      <span>{time}</span>
      <button className="bg-emerald-100 px-4 py-2 rounded-full">
        ${price}
      </button>
    </div>
  );
}

export default function StatsCard() {
  return (
    <div className="bg-zinc-100 p-6 rounded-2xl">
      <h4 className="mb-4">Today's Capacity</h4>

      <div className="bg-zinc-200 h-2 rounded-full mb-4">
        <div className="bg-emerald-500 h-full w-4/5"></div>
      </div>

      <div className="flex gap-4">
        <div className="bg-white p-4 rounded-xl flex-1">
          <p>Available</p>
          <strong>14</strong>
        </div>
        <div className="bg-white p-4 rounded-xl flex-1">
          <p>Booked</p>
          <strong>42</strong>
        </div>
      </div>
    </div>
  );
}

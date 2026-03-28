import TimeSlotCard from "./TimeSlotCard";

export default function SessionSection({ title }) {
  const slots = [
    { time: "08:00", status: "booked", title: "Tournament" },
    { time: "09:30", status: "available", price: 85 },
    { time: "11:00", status: "available", price: 85 },
    { time: "15:00", status: "featured", title: "Golden Hour" },
  ];

  return (
    <div>
      <h3 className="text-xl font-bold mb-4">{title}</h3>

      <div className="flex flex-col gap-4">
        {slots.map((slot, i) => (
          <TimeSlotCard key={i} {...slot} />
        ))}
      </div>
    </div>
  );
}

export default function DateSelector() {
  const days = ["Seg", "Ter", "Qua", "Qui", "Sex"];

  return (
    <div className="flex gap-2 bg-zinc-100 p-2 rounded-xl">
      {days.map((day, i) => (
        <div
          key={i}
          className={`w-14 h-20 flex flex-col items-center justify-center rounded-xl cursor-pointer ${
            i === 2 ? "bg-emerald-600 text-white" : "text-zinc-400"
          }`}
        >
          <span className="text-xs">{day}</span>
          <span className="font-bold">{12 + i}</span>
        </div>
      ))}
    </div>
  );
}

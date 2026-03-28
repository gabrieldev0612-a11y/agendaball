export default function Sidebar() {
  return (
    <aside className="h-screen w-64 fixed left-0 top-0 bg-zinc-50 p-6 flex flex-col">
      <div className="mb-10">
        <h1 className="text-xl font-black">Elite Pitch</h1>
        <p className="text-xs text-zinc-500">Premium Management</p>
      </div>

      <nav className="flex flex-col gap-2">
        {["Dashboard", "Calendar", "Courts", "Payments", "Settings"].map(
          (item, i) => (
            <div
              key={i}
              className={`px-4 py-3 rounded-xl cursor-pointer ${
                item === "Courts"
                  ? "bg-emerald-100 text-emerald-700"
                  : "text-zinc-500"
              }`}
            >
              {item}
            </div>
          )
        )}
      </nav>
    </aside>
  );
}

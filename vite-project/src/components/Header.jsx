export default function Header() {
  return (
    <header className="fixed left-64 right-0 top-0 bg-white shadow-sm h-20 flex items-center px-8 justify-between">
      <h1 className="text-2xl font-bold">AGENDA BALL</h1>

      <div className="flex items-center gap-4">
        <input
          placeholder="Search courts..."
          className="bg-zinc-100 px-4 py-2 rounded-full"
        />

        <button className="bg-emerald-600 text-white px-4 py-2 rounded-xl">
          Book a Pitch
        </button>

        <div className="w-10 h-10 bg-zinc-300 rounded-full"></div>
      </div>
    </header>
  );
}

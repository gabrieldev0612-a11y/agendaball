import DateSelector from "./DateSelector";

export default function HeroSection() {
  return (
    <div className="mb-12 flex justify-between items-end">
      <div>
        <h2 className="text-5xl font-bold">The Pitch is Yours.</h2>
        <p className="text-zinc-500 mt-4">
          Schedule your football sessions easily.
        </p>
      </div>

      <DateSelector />
    </div>
  );
}

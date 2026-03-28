import PitchCard from "./PitchCard";
import StatsCard from "./StatsCard";
import SessionSection from "./SessionSection";

export default function ScheduleGrid() {
  return (
    <div className="grid grid-cols-12 gap-8">
      <div className="col-span-4 flex flex-col gap-6">
        <PitchCard />
        <StatsCard />
      </div>

      <div className="col-span-8 flex flex-col gap-6">
        <SessionSection title="Morning Session" />
        <SessionSection title="Afternoon Session" />
      </div>
    </div>
  );
}

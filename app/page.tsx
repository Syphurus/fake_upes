import { StudentProfileCard } from "@/components/StudentProfileCard";
import { AttendanceSummaryCard } from "@/components/AttendanceSummaryCard";

export default function Home() {
  return (
    <div className="space-y-6">
      {/* Student Profile Card */}
      <StudentProfileCard />

      {/* Attendance Summary Card */}
      <AttendanceSummaryCard />
    </div>
  );
}

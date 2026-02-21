import { Clock } from "lucide-react";

export default function AttendanceCard() {
  return (
    <div className="bg-white rounded-2xl p-6 border border-zinc-100">
      <div className="flex items-center gap-2 mb-4">
        <Clock className="h-4 w-4 text-blue-500" />
        <h3 className="font-medium">Today's Attendance</h3>
      </div>
      <div className="space-y-3">
        <div className="flex justify-between">
          <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 bg-green-500 rounded-full"></div>
            <span>In Office / Remote</span>
          </div>
          <span className="font-semibold">189</span>
        </div>

        <div className="flex justify-between">
          <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 bg-gray-300 rounded-full"></div>
            <span>Out / On Leave</span>
          </div>
          <span className="font-semibold">58</span>
        </div>

        <div className="w-full bg-zinc-300 h-2 rounded-full mt-4">
          <div className="bg-green-500 h-2 rounded-full w-[77%]" />
        </div>

        <p className="text-sm text-gray-500 mt-2">77% workforce active today</p>
      </div>
    </div>
  );
}

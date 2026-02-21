import { Calendar } from "lucide-react";

export default function BirthdayCard() {
  return (
    <div className="bg-white rounded-2xl p-6 border border-zinc-100">
      <div className="flex items-center gap-2 mb-4">
        <Calendar className="text-purple-500 h-4 w-5" />
        <h3>Upcoming Birthdays & Anniversaries</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {["Sarah Johnson", "Michael Rodriguez", "Emily Chen"].map((name, i) => (
          <div
            key={i}
            className="bg-purple-50 rounded-xl p-4 flex items-center gap-4"
          >
            <div className="w-10 h-10 bg-purple-200 rounded-full flex items-center justify-center">
              🎂
            </div>
            <div>
              <p className="font-semibold">{name}</p>
              <p className="text-sm text-gray-400">Feb {15 + i * 3}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

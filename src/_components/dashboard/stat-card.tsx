import { Calendar, Gift, LucideLuggage, UserPlus, Users } from "lucide-react";

export default function StatCard({
  statsData,
}: {
  statsData: StatCardProps | undefined;
}) {
  const { total_employees, new_hire_count, upcoming_event, open_positions } =
    statsData || {
      total_employees: 0,
      new_hire_count: 0,
      upcoming_event: 0,
      open_positions: 0,
    };
  return (
    <>
      <div className=" rounded-2xl p-6 border bg-white border-zinc-100">
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-400">Total Employees</p>
          <Users className="h-4 w-4 text-pri-main" />
        </div>
        <h2 className="text-3xl font-semibold mt-3">{total_employees}</h2>
        <p className="text-sm text-green-400 mt-2">+12% from last month</p>
      </div>
      <div className=" rounded-2xl p-6 border bg-white border-zinc-100">
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-400">New Hires This Month</p>
          <UserPlus className="h-4 w-4 text-green-600" />
        </div>
        <h2 className="text-3xl font-semibold mt-3">{new_hire_count}</h2>
        <p className="text-sm text-gray-500 mt-2">5 more next week</p>
      </div>
      <div className=" rounded-2xl p-6 border bg-white border-zinc-100">
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-400">Upcoming Events</p>
          <Calendar className="h-4 w-4 text-purple-500" />
        </div>
        <h2 className="text-3xl font-semibold mt-3">{upcoming_event}</h2>
        <p className="text-sm text-gray-500 mt-2">Birthdays & anniversaries</p>
      </div>
      <div className=" rounded-2xl p-6 border bg-white border-zinc-100">
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-400">Open Positions</p>
          <LucideLuggage className="h-4 w-4 text-orange-500" />
        </div>
        <h2 className="text-3xl font-semibold mt-3">{open_positions}</h2>
        <p className="text-sm text-gray-500 mt-2">Across 6 departments</p>
      </div>
    </>
  );
}

"use client";

import { useDashboardStats } from "@/lib/api/dashboard-service";
import ActionItems from "./action-items";
import AttendanceCard from "./attendance-card";
import BirthdayCard from "./birthday-section";
import DepartmentChart from "./departments-chart";
import HeadcountChart from "./head-count-chart";
import StatCard from "./stat-card";

export default function DashboardPage() {
  const { data: statsData } = useDashboardStats();

  return (
    <div className="min-h-screen  p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold">Dashboard</h1>
        <p className="text-gray-400 mt-1">
          Welcome back! Here's what's happening with your organization.
        </p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard statsData={statsData} />
      </div>

      {/* Attendance + Action */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <AttendanceCard />
        <div className="xl:col-span-2">
          <ActionItems />
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <HeadcountChart />
        <DepartmentChart />
      </div>

      {/* Birthdays */}
      <BirthdayCard />
    </div>
  );
}

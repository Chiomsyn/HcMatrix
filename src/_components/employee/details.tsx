"use client";
import { useParams } from "next/navigation";
import EmployeeHeader from "./employee-header";
import PersonalInfoCard from "./personal-info-card";
import { useEmployeeById } from "@/lib/api/dashboard-service";
import { Skeleton } from "../ui/skeleton";

export default function EmployeeDetailsPage() {
  const params = useParams();
  const staffId = params.id as string;

  const { data: staffData, isLoading: staffLoading } = useEmployeeById(staffId);

  const employee = staffData?.data as DetailsEmployeeParams;

  if (staffLoading) {
    return (
      <div className="min-h-screen bg-linear-to-b from-background to-muted/20">
        <div className="border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 sticky top-0 z-50">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-6 w-64" />
              </div>
              <Skeleton className="h-10 w-32" />
            </div>
          </div>
        </div>
        <div className="container mx-auto px-6 py-8">
          <Skeleton className="h-150 w-full" />
        </div>
      </div>
    );
  }

  if (!staffData) {
    return (
      <div className="min-h-screen bg-muted/40 p-6 space-y-6">
        Employee not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/40 p-6 space-y-6">
      <EmployeeHeader
        full_name={employee.full_name}
        image_url={employee.image_url}
        emp_type={employee.emp_type}
        job_title={employee.job_title}
      />
      <PersonalInfoCard statsData={employee} />
    </div>
  );
}

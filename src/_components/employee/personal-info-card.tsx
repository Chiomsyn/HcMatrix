"use client";

import { Card } from "@/_components/ui/card";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/_components/ui/tabs";
import { Separator } from "@/_components/ui/separator";
import { formatDate } from "@/lib/utils";

export default function PersonalInfoCard({
  statsData,
}: {
  statsData: DetailsEmployeeParams | undefined;
}) {
  const {
    email,
    phone,
    dob,
    address,
    department,
    next_of_kin,
    phone_no_nok,
    job_title,
    emp_type,
    start_date,
    manager,
    current_salary,
    tenure,
  } = statsData || {};
  return (
    <div>
      <Tabs defaultValue="personal" className="w-full">
        {/* Tabs */}
        <TabsList className="bg-muted rounded-full p-1 mb-6 w-full">
          <TabsTrigger value="personal" className="rounded-full px-6">
            Personal Info
          </TabsTrigger>
          <TabsTrigger value="employment" className="rounded-full px-6">
            Employment
          </TabsTrigger>
        </TabsList>

        {/* Personal Tab */}
        <TabsContent value="personal">
          <Card className="space-y-8  p-6">
            {/* Personal Information */}
            <section>
              <h2 className="text-lg font-semibold mb-6">
                Personal Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Info label="Email" value={email} />
                <Info label="Phone" value={phone} />
                <Info label="Date of Birth" value={dob} />
                <Info label="Address" value={address} />
                <Info label="Department" value={department} />
              </div>
            </section>

            <Separator />

            {/* Emergency Contact */}
            <section>
              <h2 className="text-lg font-semibold mb-6">Emergency Contact</h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Info label="Name" value={next_of_kin} />
                <Info label="Relationship" value="Spouse" />
                <Info label="Phone" value={phone_no_nok} />
              </div>
            </section>
          </Card>
        </TabsContent>

        {/* Employment Tab */}
        <TabsContent value="employment">
          <Card className="space-y-8  p-6">
            {/* Employment Information */}
            <section>
              <h2 className="text-lg font-normal mb-6">Employment Detais</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Info label="Job Title" value={job_title} />
                <Info label="Department" value={department} />
                <Info label="Employment Type" value={emp_type} />
                <Info label="Start Date" value={formatDate(start_date || "")} />
                <Info label="Manager" value={manager} />
                <Info
                  label="Current Salary"
                  value={`$ ${current_salary?.toLocaleString()}`}
                />
              </div>
            </section>

            <Separator />

            {/* Emergency Contact */}
            <section>
              <h2 className="text-lg font-semibold mb-3">Tenure at Company</h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <p className="font-medium">{tenure || "Not provided"}</p>
              </div>
            </section>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string | undefined }) {
  return (
    <div className="space-y-1">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="font-medium">{value || "Not provided"}</p>
    </div>
  );
}

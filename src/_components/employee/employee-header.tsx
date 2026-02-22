"use client";

import { ArrowLeft } from "lucide-react";
import { Button } from "@/_components/ui/button";
import { Badge } from "@/_components/ui/badge";
import { Card } from "@/_components/ui/card";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function EmployeeHeader({
  full_name,
  image_url,
  emp_type,
  job_title,
}: {
  full_name: string;
  image_url: string;
  emp_type: string;
  job_title: string;
}) {
  const router = useRouter();
  return (
    <div className="space-y-4">
      {/* Back Button */}
      <Button
        onClick={() => router.back()}
        variant="ghost"
        className="gap-2 pl-0"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Employees
      </Button>

      {/* Profile Card */}
      <Card className="p-6 rounded-2xl">
        <div className="flex items-center gap-6">
          <Image
            src={image_url}
            alt={full_name}
            width={8000}
            height={8000}
            className="rounded-full h-20 w-20 bg-purple-100 object-contain"
          />

          <div>
            <h1 className="text-3xl font-semibold">{full_name}</h1>
            <p className="text-muted-foreground text-lg">{job_title}</p>

            <div className="flex items-center gap-3 mt-3">
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                Active
              </Badge>
              <span className="text-muted-foreground">{emp_type}</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

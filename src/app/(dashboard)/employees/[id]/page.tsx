"use client";

import EmployeeDetailsPage from "@/_components/employee/details";
import { withAuth } from "@/contexts/auth-context";

export default withAuth(EmployeeDetailsPage);

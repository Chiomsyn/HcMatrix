"use client";

import EmployeesPage from "@/_components/employee";
import { withAuth } from "@/contexts/auth-context";

export default withAuth(EmployeesPage);

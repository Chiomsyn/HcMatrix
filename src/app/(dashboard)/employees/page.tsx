"use client";

import EmployeesPage from "@/_components/employee/list";
import { withAuth } from "@/contexts/auth-context";

export default withAuth(EmployeesPage);

"use client";

import DashboardPage from "@/_components/dashboard";
import { withAuth } from "@/contexts/auth-context";

export default withAuth(DashboardPage);

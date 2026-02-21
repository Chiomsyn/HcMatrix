interface FilterEmployeesParams {
  name?: string;
  email?: string;
  job_title?: string;
  department?: string;
  employment_type?: string;
  status?: string;
  location?: string;
  current_page?: number;
  per_page?: number;
}

interface StatCardProps {
  total_employees: number;
  new_hire_count: number;
  upcoming_event: number;
  open_positions: number;
}

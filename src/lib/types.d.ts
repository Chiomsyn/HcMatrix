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

interface DetailsEmployeeParams {
  full_name: string;
  address: string;
  phone_no_nok: string;
  email: string;
  image_url: string;
  department: string;
  spouse?: string;
  dob: string;
  next_of_kin: string;
  marital_status: string;
  job_title: string;
  emp_type: string;
  start_date?: string;
  manager?: string;
  phone?: string;
  current_salary?: number;
  tenure?: string;
}

interface StatCardProps {
  total_employees: number;
  new_hire_count: number;
  upcoming_event: number;
  open_positions: number;
}

interface Employee {
  id: string;
  full_name: string;
  email: string;
  job_title: string;
  department: string;
  employment_type: string;
  status: string;
  location: string;
  start_date: string;
}

interface PaginatedEmployees {
  patients: Employee[];
  meta: {
    total: number;
    current_page: number;
    per_page: number;
    totalPages: number;
  };
}

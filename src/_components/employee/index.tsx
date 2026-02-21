import { useEmployees } from "@/lib/api/dashboard-service";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Search,
  User,
  UserPlus,
} from "lucide-react";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/_components/ui/select";
import { cn, formatDate } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/_components/ui/table";

enum employeestatus {
  ACTIVE = "active",
  ONBOARDING = "onboarding",
  ONLEAVE = "On Leave",
}

enum filterTypes {
  NAME = "name",
  EMAIL = "email",
  JOB_TITLE = "job_title",
  DEPARTMENT = "department",
  EMPLOYMENT_TYPE = "employment_type",
  LOCATION = "location",
  STATUS = "status",
}

interface Employee {
  id: string;
  full_name: string;
  email: string;
  job_title: string;
  department: string;
  location: string;
  employment_type: string;
  start_date: string;
  status: string;
}

const EmployeesPage = () => {
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    searchBy: filterTypes.NAME,
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const buildApiParams = () => {
    const params: any = {
      [filters.searchBy]: debouncedSearch || undefined,
      current_page: currentPage,
      per_page: 20,
    };

    Object.keys(params).forEach(
      (key) => params[key] === undefined && delete params[key],
    );

    return params;
  };

  const {
    data: { employees = [], meta } = {
      employees: [],
      meta: { total: 0, current_page: 1, per_page: 20, totalPages: 0 },
    },
    isLoading,
    refetch,
  } = useEmployees(buildApiParams());

  useEffect(() => {
    if (meta?.current_page && meta.current_page !== currentPage) {
      setCurrentPage(meta.current_page);
    }
  }, [meta?.current_page]);

  const handleFilterChange = (key: string, value: any) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setSearchQuery("");
    setDebouncedSearch("");
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    refetch();
  };

  const getSearchPlaceholder = () => {
    switch (filters.searchBy) {
      case filterTypes.NAME:
        return "Search by employee name...";
      case filterTypes.EMAIL:
        return "Search by email address...";
      case filterTypes.JOB_TITLE:
        return "Search by job title...";
      case filterTypes.DEPARTMENT:
        return "Search by department...";
      case filterTypes.EMPLOYMENT_TYPE:
        return "Search by employment type...";
      case filterTypes.LOCATION:
        return "Search by location...";
      case filterTypes.STATUS:
        return "Search by status...";
      default:
        return "Search...";
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status?.toLowerCase()) {
      case employeestatus.ACTIVE:
        return "bg-green-500/20 text-green-400";
      case employeestatus.ONBOARDING:
        return "bg-blue-500/20 text-blue-400";
      case employeestatus.ONLEAVE:
        return "bg-yellow-500/20 text-yellow-400";
      default:
        return "bg-gray-500/20 text-gray-400";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Employees</h1>
            <p className="text-muted-foreground">
              Manage and view your organization's workforce
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button size="lg" asChild className="gap-2">
              <Link href="/employee/add">
                <UserPlus className="h-4 w-4" />
                Add New Employee
              </Link>
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 w-full">
            {/* Search Type Dropdown */}
            <div className="w-48">
              <Select
                value={filters.searchBy}
                onValueChange={(value: filterTypes) =>
                  handleFilterChange("searchBy", value)
                }
              >
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Search by" />
                </SelectTrigger>
                <SelectContent>
                  {Object.values(filterTypes).map((type) => (
                    <SelectItem key={type} value={type}>
                      {type
                        .split("_")
                        .map(
                          (word) =>
                            word.charAt(0).toUpperCase() +
                            word.slice(1).toLowerCase(),
                        )
                        .join(" ")}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Search Bar */}
            <div className="relative w-full max-w-lg bg-white border border-gray-50 rounded-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={getSearchPlaceholder()}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-11"
              />
            </div>
          </div>

          <Button
            className="bg-white border shadow-none text-black font-normal"
            disabled={isLoading}
          >
            <Download className="h-4 w-4" />
            Export to CSV
          </Button>
        </div>
      </div>

      {/* Employee Table */}
      <div className="border border-zinc-200 rounded overflow-hidden">
        <div className="p-0">
          {isLoading ? (
            <div className="flex items-center justify-center h-96">
              <div className="text-center space-y-4">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-slate-200 border-t-slate-900"></div>
                <p className="text-slate-600 font-medium">
                  Loading employee records...
                </p>
              </div>
            </div>
          ) : employees.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-96 p-8">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                <User className="h-10 w-10 text-slate-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                No employee found
              </h3>
              <p className="text-slate-600 text-center mb-6 max-w-sm">
                {debouncedSearch
                  ? `No employees match your ${filters.searchBy.replace("_", " ")} search`
                  : "No employees found with the current filters"}
              </p>
              {(debouncedSearch || Object.keys(filters).length > 1) && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("");
                    setDebouncedSearch("");
                    setFilters({ searchBy: filterTypes.NAME });
                  }}
                >
                  Clear filters
                </Button>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-b border-slate-200 hover:bg-transparent">
                    <TableHead className="font-bold text-slate-900 text-xs uppercase tracking-wide px-8 py-4">
                      Employee
                    </TableHead>
                    <TableHead className="font-bold text-slate-900 text-xs uppercase tracking-wide px-8 py-4">
                      Job Title
                    </TableHead>
                    <TableHead className="font-bold text-slate-900 text-xs uppercase tracking-wide px-8 py-4">
                      Department
                    </TableHead>
                    <TableHead className="font-bold text-slate-900 text-xs uppercase tracking-wide px-8 py-4">
                      Location
                    </TableHead>
                    <TableHead className="font-bold text-slate-900 text-xs uppercase tracking-wide px-8 py-4">
                      Type
                    </TableHead>
                    <TableHead className="font-bold text-slate-900 text-xs uppercase tracking-wide px-8 py-4">
                      Start Date
                    </TableHead>
                    <TableHead className="font-bold text-slate-900 text-xs uppercase tracking-wide px-8 py-4">
                      Status
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {employees.map((employee: Employee) => (
                    <TableRow
                      key={employee.id}
                      className="border-b border-slate-100 bg-white hover:bg-slate-50 transition-colors duration-200"
                    >
                      <TableCell className="px-8 py-5">
                        <p className="text-pri-main font-semibold">
                          {employee.full_name}
                        </p>
                        <span className="text-sm text-gray-500 truncate max-w-xs">
                          {employee.email}
                        </span>
                      </TableCell>
                      <TableCell className="px-8 py-5">
                        <span className="font-medium">
                          {employee.job_title}
                        </span>
                      </TableCell>
                      <TableCell className="px-8 py-5">
                        <span className="font-medium">
                          {employee.department}
                        </span>
                      </TableCell>
                      <TableCell className="px-8 py-5">
                        <span className="font-medium">{employee.location}</span>
                      </TableCell>
                      <TableCell className="px-8 py-5">
                        <span className="font-medium">
                          {employee.employment_type}
                        </span>
                      </TableCell>
                      <TableCell className="px-8 py-5">
                        <p className="text-sm">
                          {formatDate(employee.start_date)}
                        </p>
                      </TableCell>
                      <TableCell className="px-8 py-5">
                        <div
                          className={cn(
                            "inline-flex w-full items-center justify-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium",
                            getStatusBadgeVariant(employee.status),
                          )}
                        >
                          <span className="font-medium">{employee.status}</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </div>

        {employees.length > 0 && meta.total > 1 && (
          <div className="border-t border-slate-200 px-8 py-6 bg-slate-50">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium text-slate-700">
                Showing{" "}
                <span className="font-semibold text-slate-900">
                  {Math.min((currentPage - 1) * meta.per_page + 1, meta.total)}
                </span>{" "}
                to{" "}
                <span className="font-semibold text-slate-900">
                  {Math.min(currentPage * meta.per_page, meta.total)}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-slate-900">
                  {meta.total}
                </span>{" "}
                employees
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                  className="border-slate-300 text-slate-700 hover:bg-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </Button>
                <div className="flex items-center gap-1">
                  {Array.from(
                    { length: Math.min(5, meta.totalPages) },
                    (_, i) => {
                      let pageNum;
                      if (meta.totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (currentPage <= 3) {
                        pageNum = i + 1;
                      } else if (currentPage >= meta.totalPages - 2) {
                        pageNum = meta.totalPages - 4 + i;
                      } else {
                        pageNum = currentPage - 2 + i;
                      }
                      return (
                        <Button
                          key={pageNum}
                          variant={
                            currentPage === pageNum ? "default" : "outline"
                          }
                          size="sm"
                          className={cn(
                            "h-9 w-9 p-0 font-semibold",
                            currentPage === pageNum
                              ? "bg-slate-900 text-white hover:bg-slate-800"
                              : "border-slate-300 text-slate-700 hover:bg-white",
                          )}
                          onClick={() => handlePageChange(pageNum)}
                        >
                          {pageNum}
                        </Button>
                      );
                    },
                  )}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === meta.totalPages}
                  onClick={() => handlePageChange(currentPage + 1)}
                  className="border-slate-300 text-slate-700 hover:bg-white"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmployeesPage;

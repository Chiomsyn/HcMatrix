import { useQuery } from "@tanstack/react-query";
import { apiClient } from "./api-client";

export const dashboardService = {
  // Get dashboard info
  getDashboardStats: async (): Promise<StatCardProps> => {
    const response = await apiClient.get("/api/v1/dashboard");
    return response.data;
  },

  // Get employee list
  getEmployees: async (params?: FilterEmployeesParams) => {
    const response = await apiClient.get("/api/v1/employee", { params });
    return response.data;
  },

  // Get employee by ID
  getEmployeeById: async (id: string) => {
    console.log("first");
    const response = await apiClient.get(`/api/v1/employee/${id}`);
    return response.data;
  },
};

// React Query Hooks
export const useDashboardStats = () => {
  return useQuery({
    queryKey: ["dashboard", "employee"],
    queryFn: () => dashboardService.getDashboardStats(),
  });
};

export const useEmployees = (params: FilterEmployeesParams = {}) => {
  return useQuery({
    queryKey: ["employee", params],
    queryFn: () => dashboardService.getEmployees(params),
    select: (data) => {
      if (data.success) {
        return {
          employees: Array.isArray(data.data)
            ? data.data
            : data.data?.data || [],
          meta: data.meta || {
            total: 0,
            current_page: 1,
            per_page: 20,
            totalPages: 0,
          },
        };
      }
      return {
        patients: [],
        meta: { total: 0, current_page: 1, per_page: 20, totalPages: 0 },
      };
    },
  });
};

export const useEmployeeById = (id: string) => {
  return useQuery({
    queryKey: ["employee", id],
    queryFn: () => dashboardService.getEmployeeById(id),
    enabled: !!id,
  });
};

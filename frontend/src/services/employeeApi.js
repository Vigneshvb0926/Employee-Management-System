import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { addEmployee, deleteEmployee } from "../features/employees/employeeSlice";

export const employeeApi = createApi({
    reducerPath: "employeeApi",

    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:5000/api"
    }),

    tagTypes: ["Employees"],

    endpoints: (builder) => ({

        //GET all employees
        getEmployees: builder.query({
            query: () => "/employees",
            providesTags: ["Employees"]
        }),

        //POST new employee
        addEmployee: builder.mutation({
            query: (employee) => ({
                url: "/employees",
                method: "POST",
                body: employee
            }),
            invalidatesTags: ["Employees"]
        }),

        //PUT update employee
        updateEmployee: builder.mutation({
            query: ({ id, ...updatedEmployee }) => ({
                url: `/employees/${id}`,
                method: "PUT",
                body: updatedEmployee
            }),
            invalidatesTags: ["Employees"]
        }),

        //DELETE employee
        deleteEmployee: builder.mutation({
            query: (id) => ({
                url: `/employees/${id}`,
                method:"DELETE"
            }),
            invalidatesTags: ["Employees"]
        })
    })
});

export const {
    useGetEmployeesQuery,
    useAddEmployeeMutation,
    useUpdateEmployeeMutation,
    useDeleteEmployeeMutation
} = employeeApi;
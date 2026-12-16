import { configureStore } from "@reduxjs/toolkit";

import employeeReducer from "../features/employees/employeeSlice";
import { employeeApi} from "../services/employeeApi"

export const store = configureStore({
    reducer: {
        employees: employeeReducer,

        [employeeApi.reducerPath]: employeeApi.reducer
    },

    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(employeeApi.middleware)
});
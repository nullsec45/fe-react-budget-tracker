// import "dotenv/config";

const BASE_URL=import.meta.env.VITE_API_URL;

const ENDPOINTS={
    BUDGET:{
        GET:"api/budgets",
        UPDATE:"api/budgets"
    },
    EXPENSE:{
        GET:"api/expenses",
        STORE:"api/expenses",
        DELETE:"api/expenses",
    },
    SUMMARY:{
        GET:"api/summary"
    }
}


export  {
    ENDPOINTS,
    BASE_URL
};

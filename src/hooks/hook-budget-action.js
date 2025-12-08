import { useCallback } from "react";
import { 
  getBudget, 
  getExpenses, 
  updateBudget, 
  addExpense, 
  deleteExpense,
  getSummary 
} from '../api'; 

const useBudgetActions = () => {

    const fetchInitialData = useCallback(async () => {
        const [budgetRes, expenseRes, summaryRes] = await Promise.all([
            getBudget(),
            getExpenses(),
            getSummary()
        ]);

        if (budgetRes?.status === false) {
            throw new Error(budgetRes?.error?.message || "Gagal load data budget");
        }

        if (expenseRes?.status === false) {
            throw new Error(expenseRes?.error?.message || "Gagal load data expense");
        }

        if (summaryRes?.status === false) {
            throw new Error(summaryRes?.error?.message || "Gagal load data summary");
        }

        return {
            budget: budgetRes.data,
            expenses: expenseRes.data,
            summary:summaryRes.data,
        };
    }, []);

    const updateBudgetAction = useCallback(async (amount) => {
        const res = await updateBudget({ amount_budget:amount });
        
        if (res?.status === false)  throw new Error(res.message || "Gagal update budget");

        return res;
    }, []);

    const addExpenseAction = useCallback(async (payload) => {
        const res = await addExpense(payload);
      
        if (res?.status === false) throw new Error(res?.message || "Gagal tambahkan expense");
      
        return res.data || res;
    }, []);

    const deleteExpenseAction = useCallback(async (id) => {
        const res = await deleteExpense(id);
        if (res?.status === false) throw new Error(res.error?.message);
        return true; 
    }, []);

    return {
        fetchInitialData,
        updateBudget: updateBudgetAction,
        addExpense: addExpenseAction,
        deleteExpense: deleteExpenseAction
    };
};

export default useBudgetActions;
import { api } from "../utils/fetch";
import { BASE_URL, ENDPOINTS } from "../utils/contants/endpoint";

const buildUrl = (path, id="") => id ? `${BASE_URL}/${path}/${id}`.replace(/([^:]\/)\/+/g, "$1") : `${BASE_URL}/${path}`.replace(/([^:]\/)\/+/g, "$1");

const getExpenses=async() => {
    try{
        const result = await api.get(buildUrl(ENDPOINTS.EXPENSE.GET));

        return result;
    }catch(error){
        return error
    }
}

const addExpense=async (payload) => {
    try{
        const response=await api.post(buildUrl(ENDPOINTS.EXPENSE.STORE), payload, {});

        return response;
    }catch(error){
        return error
    }
}

const deleteExpense=async (id) => {
    try{
        const response=await api.delete(buildUrl(ENDPOINTS.EXPENSE.DELETE, id));

        return response;
    }catch(error){

    }
}

export {
    getExpenses,
    addExpense,
    deleteExpense,
}
import { api } from "../utils/fetch";
import { BASE_URL, ENDPOINTS } from "../utils/contants/endpoint";

const buildUrl = (path) => `${BASE_URL}/${path}`.replace(/([^:]\/)\/+/g, "$1");

const getBudget=async() => {
    try{
        const result = await api.get(buildUrl(ENDPOINTS.BUDGET.GET));

        return result;
    }catch(error){
        return error
    }
}

const updateBudget=async (payload) => {
    try{
        const response=await api.put(buildUrl(ENDPOINTS.BUDGET.UPDATE), payload, {});

        return response;
    }catch(error){
        return error
    }
}

export {
    getBudget,
    updateBudget
}
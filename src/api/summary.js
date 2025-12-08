import { api } from "../utils/fetch";
import { BASE_URL, ENDPOINTS } from "../utils/contants/endpoint";

const buildUrl = (path, id="") => id ? `${BASE_URL}/${path}/${id}`.replace(/([^:]\/)\/+/g, "$1") : `${BASE_URL}/${path}`.replace(/([^:]\/)\/+/g, "$1");

const getSummary=async() => {
    try{
        const result = await api.get(buildUrl(ENDPOINTS.SUMMARY.GET));

        return result;
    }catch(error){
        return error
    }
}

export {
    getSummary,
}
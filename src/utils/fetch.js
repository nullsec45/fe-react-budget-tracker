import "dotenv/config";

class ApiError extends Error{
    constructor(message, status, data){
        super(message);
        this.name='ApiError';
        this.status=status;
        this.data=data;
    }
}

const request=async(endpoint, options={}) => {
    const {
        method='GET',
        body,
        headers={},
        params,
        timeout=DEFAULT_TIMEOUT,
        ...customConfig
    }=options;

    const controller=new AbortController();
    const id=setTimeout(() =>  controller.abort(), timeout);

    const config={
        method,
        headers:{
            'Content-Type':'application/json',
            'Accept':'application/json',
            ...headers
        },
        signal:controller.signal,
        ...customConfig,
    };

    if(body){
        config.body=JSON.stringify(body);
    }

    const token = localStorage.getItem('token'); 
    if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
    }

    let url = `${BASE_URL}${endpoint}`;
    if (params) {
        const queryString = new URLSearchParams(params).toString();
        url += `?${queryString}`;
    }

    try {
            const response = await fetch(url, config);
            clearTimeout(id); 

            const contentType = response.headers.get('content-type');
            let data;
            if (contentType && contentType.includes('application/json')) {
            data = await response.json();
            } else {
            data = await response.text();
            }

            if (!response.ok) {
            throw new ApiError(
                data?.message || 'Terjadi kesalahan pada server',
                response.status,
                data
            );
            }

            return data;
    } catch (error) {
        clearTimeout(id);
        
        if (error.name === 'AbortError') {
        throw new ApiError('Request timeout: Server tidak merespon.', 408, null);
        }
    
         throw error;
   }
}


export const api = {
  get: (endpoint, options) => request(endpoint, { ...options, method: 'GET' }),
  post: (endpoint, body, options) => request(endpoint, { ...options, method: 'POST', body }),
  put: (endpoint, body, options) => request(endpoint, { ...options, method: 'PUT', body }),
  patch: (endpoint, body, options) => request(endpoint, { ...options, method: 'PATCH', body }),
  delete: (endpoint, options) => request(endpoint, { ...options, method: 'DELETE' }),
};
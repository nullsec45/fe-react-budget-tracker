// import "dotenv/config";
const DEFAULT_TIMEOUT=100000;

class ApiError extends Error{
    constructor(message, status, statusCode, data){
        super(message);
        this.name='ApiError';
        this.status=status;
        this.data=data;
        this.statusCode=statusCode;
    }
}

const request=async(url, options={}) => {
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

    let urlComplete = `${url}`;
    if (params) {
        const queryString = new URLSearchParams(params).toString();
        urlComplete += `?${queryString}`;
    }

    try {
            const response = await fetch(urlComplete, config);
            clearTimeout(id); 

            const contentType = response.headers.get('content-type');
            let data;
            if (contentType && contentType.includes('application/json')) {
                 data = await response.json();
            } else {
                data = await response.text();
            }

            if (!response.status) {
                throw new ApiError(
                    data?.message || 'Terjadi kesalahan pada server',
                    response.status,
                    response.statusCode.
                    data
                );
            }

            return data;
    } catch (error) {
        clearTimeout(id);
        
        if (error.name === 'AbortError') {
        throw new ApiError('Request timeout: Server tidak merespon.', false, 408, null);
        }
    
         throw error;
   }
}


export const api = {
  get: (url, options) => request(url, { ...options, method: 'GET' }),
  post: (url, body, options) => request(url, { ...options, method: 'POST', body }),
  put: (url, body, options) => request(url, { ...options, method: 'PUT', body }),
  patch: (url, body, options) => request(url, { ...options, method: 'PATCH', body }),
  delete: (url, options) => request(url, { ...options, method: 'DELETE' }),
};
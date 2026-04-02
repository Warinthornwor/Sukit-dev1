const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// สร้าง instance สำหรับเรียก API
class ApiClients {
    constructor(){
        this.baseURL = API_BASE_URL;
    }

    // ดึง userId จาก localStorage หรือ context (เดี๋ยวแก้ตามระบบ auth จริง)
    
    getAuthHeaders(){
        const userId = localStorage.getItem('userId') || '1'; // ชั่วคราวใช้ user 1
        return{
            'Content-Type': 'application/json',
            'x-user-id': userId,
        };
    }

    async req(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const { headers: extraHeaders, ...restOptions } = options;
        const config = {
            headers: {
                ...this.getAuthHeaders(),
                ...extraHeaders,
            },
            ...restOptions,
        };

        try{
            const res = await fetch(url, config);
            const data = await res.json();

            if(!res.ok){
                throw new Error(data.error || 'API request failed')
            }

            return data;
        }catch (error){
            console.error('API Error:', error);
            throw error;
        }
    }

    // GET req
    async get(endpoint){
        return this.req(endpoint, { method: 'GET'});
    }

    // POST req
    async post(endpoint, body){
        return this.req(endpoint, {
            method: 'POST',
            body: JSON.stringify(body),
        });
    }

    // PATCH req
    async patch(endpoint, body){
        return this.req(endpoint, {
            method: 'PATCH',
            body: JSON.stringify(body),
        });
    }

    // DELETE req
    async delete(endpoint){
        return this.req(endpoint, { method: 'DELETE'});
    }
}

export const api = new ApiClients();

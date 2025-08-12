

const api = {
    // 通用请求方法
    async request(url, options = {}) {
        try {
            const response = await fetch(url, {
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers,
                },
                ...options,
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('API request failed:', error);
            throw error;
        }
    },

    // 认证API
    login: async (credentials) => {
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(credentials),
        });

        if (!response.ok) {
            if (response.status === 401) {
                throw new Error('Unauthorized');
            }
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    },

    // 用户管理API
    users: {
        getAll: () => api.request('/api/users'),
        getById: (id) => api.request(`/api/users/${id}`),
        create: (user) => api.request('/api/users', {
            method: 'POST',
            body: JSON.stringify(user),
        }),
        update: (id, user) => api.request(`/api/users/${id}`, {
            method: 'PUT',
            body: JSON.stringify(user),
        }),
        delete: (id) => api.request(`/api/users/${id}`, {
            method: 'DELETE',
        }),
    },

    // 空气质量API
    airQuality: {
        getAll: () => api.request('/api/air-quality'),
        getById: (id) => api.request(`/api/air-quality/${id}`),
        create: (data) => api.request('/api/air-quality', {
            method: 'POST',
            body: JSON.stringify(data),
        }),
        update: (id, data) => api.request(`/api/air-quality/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        }),
        delete: (id) => api.request(`/api/air-quality/${id}`, {
            method: 'DELETE',
        }),
    },

    // 土壤质量API
    soilQuality: {
        getAll: () => api.request('/api/soil-quality'),
        getById: (id) => api.request(`/api/soil-quality/${id}`),
        create: (data) => api.request('/api/soil-quality', {
            method: 'POST',
            body: JSON.stringify(data),
        }),
        update: (id, data) => api.request(`/api/soil-quality/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        }),
        delete: (id) => api.request(`/api/soil-quality/${id}`, {
            method: 'DELETE',
        }),
    },

    // 水质监测API
    waterQuality: {
        getAll: () => api.request('/api/water-quality'),
        getById: (id) => api.request(`/api/water-quality/${id}`),
        create: (data) => api.request('/api/water-quality', {
            method: 'POST',
            body: JSON.stringify(data),
        }),
        update: (id, data) => api.request(`/api/water-quality/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        }),
        delete: (id) => api.request(`/api/water-quality/${id}`, {
            method: 'DELETE',
        }),
    },

    // 生物多样性API
    biodiversity: {
        getAll: () => api.request('/api/biodiversity'),
        getById: (id) => api.request(`/api/biodiversity/${id}`),
        create: (data) => api.request('/api/biodiversity', {
            method: 'POST',
            body: JSON.stringify(data),
        }),
        update: (id, data) => api.request(`/api/biodiversity/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        }),
        delete: (id) => api.request(`/api/biodiversity/${id}`, {
            method: 'DELETE',
        }),
    },

    // 碳汇计量API
    carbonSink: {
        getAll: () => api.request('/api/carbon-sink'),
        getById: (id) => api.request(`/api/carbon-sink/${id}`),
        create: (data) => api.request('/api/carbon-sink', {
            method: 'POST',
            body: JSON.stringify(data),
        }),
        update: (id, data) => api.request(`/api/carbon-sink/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        }),
        delete: (id) => api.request(`/api/carbon-sink/${id}`, {
            method: 'DELETE',
        }),
    },

    // 噪声监测API
    noiseMonitoring: {
        getAll: () => api.request('/api/noise-monitoring'),
        getById: (id) => api.request(`/api/noise-monitoring/${id}`),
        create: (data) => api.request('/api/noise-monitoring', {
            method: 'POST',
            body: JSON.stringify(data),
        }),
        update: (id, data) => api.request(`/api/noise-monitoring/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        }),
        delete: (id) => api.request(`/api/noise-monitoring/${id}`, {
            method: 'DELETE',
        }),
    },
};

export default api;
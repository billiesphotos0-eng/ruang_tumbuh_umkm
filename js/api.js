const API_BASE = '../backend/api.php';

async function apiCall(action, method = 'GET', body = null) {
  const options = { method, credentials: 'same-origin' };
  if (method !== 'GET') {
    options.headers = { 'Content-Type': 'application/json' };
    options.body = JSON.stringify(body ?? {});
  }
  const response = await fetch(API_BASE + '?action=' + action, options);
  const data = await response.json();
  return { ...data, status: response.status, ok: response.ok && data.success };
}

const AuthAPI = {
  register: payload => apiCall('register', 'POST', payload),
  login: payload => apiCall('login', 'POST', payload),
  logout: () => apiCall('logout', 'POST'),
};

const FormAPI = {
  submit: answers => apiCall('submit', 'POST', answers),
};

const DashboardAPI = {
  getStats: () => apiCall('dashboard'),
  getUmkmList({ limit = 15, offset = 0, q = '' } = {}) {
    const params = new URLSearchParams({ limit, offset, search: q });
    return apiCall('umkm_list&' + params);
  },
  getFactorAverages: () => apiCall('factor_averages'),
  getMe: () => apiCall('me'),
};

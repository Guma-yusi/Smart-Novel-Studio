const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8081/api/novel';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json'
    },
    ...options
  });

  const payload = await response.json();
  if (!response.ok || payload.success === false) {
    throw new Error(payload.message || '请求失败');
  }
  return payload.data;
}

export function fetchDemoProject() {
  return request('/project/demo');
}

export function generateIdea(body) {
  return request('/generate/idea', {
    method: 'POST',
    body: JSON.stringify(body)
  });
}

export function generateOutline(body) {
  return request('/generate/outline', {
    method: 'POST',
    body: JSON.stringify(body)
  });
}

export function generateChapter(body) {
  return request('/generate/chapter', {
    method: 'POST',
    body: JSON.stringify(body)
  });
}

const API_BASE = process.env.REACT_APP_API_URL || '';

const parseJsonResponse = async (response) => {
  const text = await response.text();
  if (!text) return {};

  try {
    return JSON.parse(text);
  } catch (parseError) {
    throw new Error(`Server returned invalid JSON: ${text}`);
  }
};

export const getData = async (url, retries = 2) => {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const fullUrl = `${API_BASE}${url}`;
      const response = await fetch(fullUrl);
      const data = await parseJsonResponse(response);
      if (!response.ok) {
        throw new Error(data.message || `Request failed: ${response.status} ${response.statusText}`);
      }
      return data;
    } catch (error) {
      if (attempt === retries) {
        console.error(`API Error calling ${API_BASE}${url}:`, error);
        const message = error instanceof TypeError
          ? `Network error contacting ${API_BASE}${url}: ${error.message}`
          : `Failed after ${retries + 1} attempts: ${error.message}`;
        throw new Error(message);
      }
      await new Promise(resolve => setTimeout(resolve, 1000 * (attempt + 1)));
    }
  }
};

export const postData = async (url, body, retries = 2) => {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const fullUrl = `${API_BASE}${url}`;
      const response = await fetch(fullUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });

      const data = await parseJsonResponse(response);
      if (!response.ok) {
        throw new Error(data.message || `Request failed: ${response.status} ${response.statusText}`);
      }

      return data;
    } catch (error) {
      if (attempt === retries) {
        console.error(`API Error calling ${API_BASE}${url}:`, error);
        const message = error instanceof TypeError
          ? `Network error contacting ${API_BASE}${url}: ${error.message}`
          : `Failed after ${retries + 1} attempts: ${error.message}`;
        throw new Error(message);
      }
      await new Promise(resolve => setTimeout(resolve, 1000 * (attempt + 1)));
    }
  }
};

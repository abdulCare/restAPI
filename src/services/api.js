const API_BASE = "/api";

class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function request(path) {
  const response = await fetch(`${API_BASE}${path}`);
  if (!response.ok) {
    let message = `Request failed with status ${response.status}`;
    try {
      const errorBody = await response.json();
      if (errorBody?.message) {
        message = errorBody.message;
      }
    } catch {
      // ignore JSON parse errors, fall back to default message
    }
    throw new ApiError(message, response.status);
  }
  return response.json();
}

export const getPosts = () => request("/posts");
export const getPostById = (id) => request(`/posts/${id}`);
export const getTags = () => request("/tags");
export const getProfile = () => request("/profile");
export const getPopularPosts = () => request("/popular-posts");
export const getSettings = () => request("/settings");
export const getHealth = () => request("/health");

export { ApiError };


const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const getToken = () => sessionStorage.getItem("adminToken");

const request = async (endpoint, options = {}, authenticated = false) => {
  const headers = {
    ...(options.headers || {}),
  };

  if (authenticated) {
    const token = getToken();

    if (!token) {
      throw new Error("Your admin session has expired. Please log in again.");
    }

    headers.Authorization = `Bearer ${token}`;
  }

  // Don't set Content-Type for FormData.
  if (!(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong.");
  }

  return data;
};

// Admin login
export const adminLogin = async (password) => {
  const data = await request("/admin/login", {
    method: "POST",
    body: JSON.stringify({ password }),
  });

  if (data.token) {
    sessionStorage.setItem("adminToken", data.token);
  }

  return data;
};

// Admin logout
export const adminLogout = () => {
  sessionStorage.removeItem("adminToken");
};

// Check whether an admin token exists
export const isAdminLoggedIn = () => Boolean(getToken());

// Get all projects, including drafts
export const getAdminProjects = () =>
  request("/projects/admin/all", {}, true);

// Get published projects for the public website
export const getPublishedProjects = () =>
  request("/projects");

// Get one published project
export const getProjectBySlug = (slug) =>
  request(`/projects/${encodeURIComponent(slug)}`);

// Upload cover image and gallery images
export const uploadProjectImages = async (coverImage, gallery = []) => {
  const formData = new FormData();

  formData.append("coverImage", coverImage);

  gallery.forEach((image) => {
    formData.append("gallery", image);
  });

  return request(
    "/projects/upload-images",
    {
      method: "POST",
      body: formData,
    },
    true
  );
};

// Create a project
export const createProject = (projectData) =>
  request(
    "/projects",
    {
      method: "POST",
      body: JSON.stringify(projectData),
    },
    true
  );

// Update a project
export const updateProject = (id, projectData) =>
  request(
    `/projects/${id}`,
    {
      method: "PUT",
      body: JSON.stringify(projectData),
    },
    true
  );

// Delete a project
export const deleteProject = (id) =>
  request(
    `/projects/${id}`,
    {
      method: "DELETE",
    },
    true
  );

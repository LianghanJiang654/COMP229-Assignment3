const API_URL = "http://localhost:3000";

export const listProjects = async () => {
  try {
    let response = await fetch(`${API_URL}/api/projects`);
    return await response.json();
  } catch (err) {
    console.error('Error fetching projects:', err);
  }
};

export const createProject = async (project) => {
  try {
    let response = await fetch(`${API_URL}/api/projects`, {
      method: 'POST',
      headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(project)
    });
    return await response.json();
  } catch (err) {
    console.error('Error creating project:', err);
  }
};

export const deleteProject = async (id) => {
  try {
    let response = await fetch(`${API_URL}/api/projects/${id}`, { method: 'DELETE' });
    return await response.json();
  } catch (err) {
    console.error('Error deleting project:', err);
  }
};

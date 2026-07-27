const config = { apiURL: "http://localhost:3000" };

// 1. 获取所有 Projects
export const listProjects = async () => {
  try {
    let response = await fetch(`${config.apiURL}/api/projects`, {
      method: 'GET'
    });
    return await response.json();
  } catch (err) {
    console.log('Error fetching projects:', err);
  }
};

// 2. 创建新 Project
export const createProject = async (project) => {
  try {
    let response = await fetch(`${config.apiURL}/api/projects`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(project)
    });
    return await response.json();
  } catch (err) {
    console.log('Error creating project:', err);
  }
};

// 3. 删除 Project
export const deleteProject = async (id) => {
  try {
    let response = await fetch(`${config.apiURL}/api/projects/${id}`, {
      method: 'DELETE'
    });
    return await response.json();
  } catch (err) {
    console.log('Error deleting project:', err);
  }
};
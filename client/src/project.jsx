import React, { useEffect, useState } from 'react';
import { listProjects } from "./datasource/api-project";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 组件加载时向后端请求数据
    listProjects().then((data) => {
      if (data && !data.error) {
        setProjects(data);
      }
      setLoading(false);
    });
  }, []);

  if (loading) {
    return <div style={{ padding: '20px' }}>Loading projects...</div>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>My Projects</h2>
      {projects.length === 0 ? (
        <p>No projects found in database.</p>
      ) : (
        <div className="project-list">
          {projects.map((item) => (
            <div key={item._id} style={{ border: '1px solid #ccc', margin: '10px 0', padding: '15px' }}>
              <h3>{item.title}</h3>
              <p><strong>Owner:</strong> {item.firstname} {item.lastname}</p>
              <p><strong>Email:</strong> {item.email}</p>
              <p><strong>Description:</strong> {item.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
    
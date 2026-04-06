import React from 'react'

const Project = ({ name, if_clicked, link_path }) => {
  const notify_user_db = (e) => {
    // If it's the DBZ page, show alert and optionally prevent default if needed
    alert('This is a fan page. All content belongs to Funimation...');
  };

  return (
    <a href={link_path} className="project_link">
      <button 
        className="project_button" 
        onClick={if_clicked ? notify_user_db : undefined} 
        type="button"
      >
        {name}
      </button>
    </a>
  );
}

export default Project;

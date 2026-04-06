import React from 'react';
import Project from './Project';

const Projects = ({projects}) => {
    return <section>
        <main>
            <div className="projects">
                {projects.map((project)=>{
                    return <Project key={project.id} {...project} />;
                })}
            </div>
        </main>
    </section>
}
export default Projects;

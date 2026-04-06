import { useEffect, useState } from 'react';
import projects from './data';
import Projects from './Projects';

const App = () => {
  const [projectButtons, setProjectButtons] = useState([]);

  const fetchProjects = async () => {
    try {
      setProjectButtons(projects);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(()=>{
    fetchProjects();
  }, []);

  return (
    <main className="app-container">
      <header className="header-section">
        <h1 id="header-title">Sean's Projects</h1>
        <div className="title-underline"></div>
      </header>

      <section className="projects-wrapper">
        <Projects projects={projects} />
      </section>
      
      <footer className="footer-nav">
        <div className='wordpress_div'>
          <a href="http://www.killertechwolf.com/WordPressPages/Sean/">
            <button className="project_button footer_btn">Sean WordPress Top</button>
          </a>
        </div>
        <div className='top_return_div'>
          <a href="http://www.killertechwolf.com/">
            <button className="project_button footer_btn">Return to Top</button>
          </a>
        </div>
      </footer>
  </main>
  );
};
export default App;

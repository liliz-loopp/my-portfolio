import { Link } from 'react-router-dom';
import { projects } from '../data/projects';

export default function Projects() {
  return (
    <div>
      <h1>My Projects</h1>

      {projects.map((project) => (
        <div key={project.id}>
          <h2>{project.title}</h2>
          <p>{project.description}</p>

          <Link to={`/projects/${project.id}`}>
            View Project
          </Link>

          <hr />
        </div>
      ))}
    </div>
  );
}
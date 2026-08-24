import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      <h1>Hi, I'm Lizle Ocariza</h1>

      <h2>Student and Aspiring Web Developer</h2>

      <p>
        Welcome to my personal portfolio. I am a student interested in
        web development and technology. This portfolio showcases some
        of the projects I have created during my studies.
      </p>

      <Link to="/projects">View My Projects</Link>
    </div>
  );
}
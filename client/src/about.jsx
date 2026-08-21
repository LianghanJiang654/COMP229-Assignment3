import BBG from '../src/assets/BBG.jfif'
import ux from '../src/assets/ux.png'
import web from '../src/assets/web.png'
import app from '../src/assets/app.png'
import hire from '../src/assets/hire.jpg'
import { Link } from 'react-router-dom'
import '../src/index.css'
import '../src/about.css'

export default function About() {
  return (
    <>
      <section id="skill">
        <span className="skillTitle">What I do</span>
        <span className="skillDesc">
          I'm Lianghan Jiang, a full-stack web developer and COMP229 student. I build
          MERN-stack applications end to end — React front ends, Express/Node APIs,
          MongoDB data models, JWT authentication, and automated tests (Jest, React
          Testing Library, Cypress) — then deploy them to the cloud.
        </span>
        <div className="skillBar">
          <img src={ux} alt="UI Design" className="skillBarImg" />
          <div className="skillBarText">
            <h2>Frontend Development</h2>
            <p>React, React Router, controlled forms with real state management, and responsive UI.</p>
          </div>
        </div>

        <div className="skillBar">
          <img src={web} alt="Web Design" className="skillBarImg" />
          <div className="skillBarText">
            <h2>Backend & APIs</h2>
            <p>Node.js/Express REST APIs, MongoDB with Mongoose, JWT-based authentication and role-based access control.</p>
          </div>
        </div>

        <div className="skillBar">
          <img src={app} alt="App Design" className="skillBarImg" />
          <div className="skillBarText">
            <h2>Testing & Deployment</h2>
            <p>Unit and end-to-end testing, CI/CD pipelines, and deploying full-stack apps to Render/Netlify/MongoDB Atlas.</p>
          </div>
        </div>
      </section>
    </>
  )
}

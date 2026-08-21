import BBG from '../src/assets/BBG.jfif'
import hire from '../src/assets/hire.jpg'
import { Link } from 'react-router-dom'
import '../src/index.css'

export default function Home() {
  return (
    <>
      <section id="intro">
        <div className="introContent">
          <span className="hello">Hello,</span><br />
          <span className="introText">
            I am <span className="introName">Lianghan Jiang</span>
            <img src={BBG} alt="profile" className="bbg" width="750" height="750" align="right" />
            <br />Full-Stack Web Developer
          </span>
          <p className="introPara">
            I'm a COMP229 student who builds full-stack MERN applications — from database
            design and authenticated REST APIs to responsive, tested React front ends.
          </p>
          <Link to="/contact"><button className="btn"><img src={hire} alt="Hire me" width="100px" height="100px" /></button></Link>
        </div>
      </section>
    </>
  )
}

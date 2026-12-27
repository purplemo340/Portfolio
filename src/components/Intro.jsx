//import Posts from './Posts.jsx';
//import postsInfo from "./postsInfo"
//import projects from './projects';
import Links  from './Links.jsx';
function Intro(){

    return(
        <div className='intro'>
            <section className="hero" aria-labelledby="hero-title">
          <div className="sun" aria-hidden="true" />
          <div className="floor" aria-hidden="true" />
          <div className="hero-copy">
            <h1 id="hero-title">HI, I&apos;M MONAE</h1>
            <p>Programmer/Analyst building dashboards, and web apps.</p>
            <div className="hero-actions">
              <a className="btn" href="/projects">
                View projects
              </a>
             
            </div>
          </div>
        </section>
            <div className='intro_text'>
            
            <div className='profile_list'>
                
                <hr />
                <Links />
                
                
                <hr></hr>
                
            </div>
        </div>
            
        </div>
    )
}
export default Intro
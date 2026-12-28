
import {
    BrowserRouter as Router,
    Routes,
    Route,
    useNavigate,
} from "react-router-dom";

import Projects from "./components/Projects.jsx";
import Proj from "./pages/Proj.jsx";
import Intro from "./components/Intro.jsx";
import Resume from "./pages/Resume.jsx";
import Header from "./components/Header.jsx";
import Project from "./components/Project.jsx";
import ViewProjects from "./pages/ViewProjects.jsx";
import Contact from "./pages/Contact.jsx";

// Home Page Component
const Home = () => {
    const navigate = useNavigate();

    return (
        <div>
            < Header />
            <Intro />
            <div className='profile-info'>
            <button hidden onClick={() =>
                 navigate("/choices")}>Click Me!</button>
                 </div>
            <Project />
        </div>
    );
};

const Choices = () => {
    return(
        <div>
            <h1>Click on each picture to learn more!</h1>
            <button >Portfolio</button>
            <button>Contact</button>
            <button>Hobbies</button>
        </div>
    )
}


function App() {
    
    
    return (
        <div className="app">
              
        <Router>
            
            {/*Implementing Routes for respective Path */}
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/Projects" element={<ViewProjects />}/>
                <Route path="Project/:id" element={<Proj />}/>  
                <Route path="/choices" element={<Choices />}/>
                <Route path="/resume" element={<Resume />} />
                <Route path="/contact" element={<Contact />} />
            </Routes>
        </Router>
        
        </div>
    ); 
}

export default App;
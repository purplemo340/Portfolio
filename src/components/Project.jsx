import {
    Link,
    
} from "react-router-dom";
import { useState } from 'react'
import list from "../list";
function Project() {
    
  const [proj, setProj] = useState(0);
  function inc(){
    if(proj < list.length -1 ){
	setProj((proj)=> proj+1)
	}
  }
  function dec(){
    if(proj >0 ){
	setProj((proj)=> proj-1)
	}
  }
    return (
        <div >
            <h3 className="center">Stage {proj+1}</h3>
		<div className="center">
            
        <button onClick={()=>{dec(proj)}}>&lt;</button>
		<img src={"/images/"+list[proj].media}/>
        <button onClick={()=>{inc(proj)}}>&gt;</button>
        </div>
        <div className="center">
		<button className="project-button"><Link className="project-link " to={"/Project/"+list[proj].id}>{list[proj].name}</Link></button>
        </div>
        
	</div>
    )
  }
  
  export default Project
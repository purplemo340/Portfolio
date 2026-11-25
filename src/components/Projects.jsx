import { useState } from 'react'
import Project from '../Project'
import Footer from '../Footer'
import list from '../list'
import skills from '../skills'

//function for slide of projects. Not in use???
function Projects() {
  const [proj, setProj] = useState(0);
  function createProject(project){
	return <Project
	name={project.name}
	img={project.img}
	link={project.link}
	id={project.id}
	/>
	
  }
  //display next project
  function nextProject(){
	if(proj < list.length -1 ){
	setProj((proj)=> proj+1)
	}
  }
  //display previous project
  function prevProject(){
	if(proj >=1){
	setProj((proj)=> proj-1)
	}
  }
  
  function currentProject(current){
	return <Project
	name={list[current].name}
	img={list[current].media}
	id={list[current].id}
	inc={nextProject}
	dec={prevProject}
	/>
  }
  
  return (

      <div>
		
		{currentProject(proj)}
		
		
		<h2> Skills</h2>
		<ul>
		{skills.map((skill) => {
			return (
				<li>
					{skill.name}
				
				</li>
			)
		}
	)}
	</ul>
	
	
    <Footer/>
    </div>
  )
}

export default Projects;

/* eslint-disable react/jsx-key */
import list from '../list.js';
import {useParams} from "react-router-dom";
import Header from '../components/Header.jsx';

function pic(id){
    if(list[id]!= undefined){
        return <img src={"/images/"+list[id].media} alt={list[id].name} />;
    }
}
function website(id){
    if(list[id].Link!= undefined){
        return <a href={list[id].Link} target='_blank'>Click to visit website</a>;
    }
    
}
function Proj(){
    const id = useParams().id;
    return(
        <div>
            < Header />
            <div>
                <div ></div>
            <h1 >{list[id - 1].name}</h1>
            </div>
            <div className='center'>
            {pic(id - 1)}
            </div>
            <div className='center'>
                {website(id - 1)}
            
            </div>
            <div className='center'>
            <p>{list[id - 1].description}</p>
            </div>
            <ul>
                {list[id - 1].bullets.map((bullet) => {
                    return (
                        <li>
                            {bullet}
                        </li>
                    )
                })}
            </ul>
            {list[id-1].skills.length?
            <h1>Skills</h1>:<br />
            }
            <ul>
                {list[id - 1].skills.map((skill) => {
                    return (
                        <li>
                            {skill}
                        </li>
                    )
                })}
            </ul>
            {list[id-1].skills.length?
            <h1>Possible Improvements</h1>:<br />}
            <ul>
                {list[id - 1].Improvements.map((improvement) => {
                    return (
                        <li>
                            {improvement}
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}

export default Proj
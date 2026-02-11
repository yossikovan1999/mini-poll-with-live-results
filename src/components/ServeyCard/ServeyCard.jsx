import { useState } from "react";
import "./ServeyCard.css"

function ServeyCard({name, counts, setCount}){
    
    const [show, setShow] = useState(false);

    function handleVote(){
        setCount((counts)=>{return {...counts, [name] : counts[name] + 1}})
    }
 

    return(
        <div className="card">
            <div>
                {name}
            </div>
            <div>
                <button onClick={handleVote}>Vote</button>
                <button onClick={()=>{setShow(!show)}}>Show</button>
            </div>
            {show && <div className="count">{`Count : ${counts[name]}`}</div>}
        </div>
    )
}

export default ServeyCard;
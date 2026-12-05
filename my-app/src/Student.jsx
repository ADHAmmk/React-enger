import { useState } from "react";

function Student (props){
    const[age, setage] = useState(0)
    return(
        <div>
            <h2>{props.name}</h2>
            <p>Age:{age}</p>
            <button onClick={ () => setage(age + 1)}>old</button>
        </div>
    )
}

export default Student
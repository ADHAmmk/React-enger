import { useState } from "react";

function Score (props) {
    const[conest,setconest]= useState(0)

    return(
        <div>
            <h2>{props.name}</h2>
            <p>Age:{conest}</p>
            <button onClick={ () => setconest(conest + 5)}>{props.button}</button>
        </div>
    )
}

export default Score
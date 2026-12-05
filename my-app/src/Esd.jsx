import { useState } from "react";

function Pop (){
    const[Word, setWord]=useState(true)
   

return(
    <>
    <input type= {Word ? "text" : "password"} />
    <button onClick={() => setWord(!Word)}>اخفاء/اظهر</button>
    </>
)

}

export default Pop



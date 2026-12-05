// import { useState } from "react";

import { useState } from "react";

// function Massege () {
//     const[ser, setser]= useState(false)

//     return(
//         <div>
//             <button onClick={() => setser (!ser)}>show</button>

//            {ser &&  <p>hello adham!</p>} 
//         </div>
//     )
// }

// export default Massege



function From (){
    const[run, setrun] = useState(true)

    return(
        <>
       <h1> {run? "Hallo":"no"}</h1>
        <button onClick={() => setrun(!run)}> login/logout</button>
        </>
    )
}

export default From
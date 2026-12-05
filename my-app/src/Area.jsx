import { useState } from "react"

// function Farest(){
// const[Deft, setDeft]=useState(false)

//     function Gad(){
//         setDeft("mohamed")
//     }

//     return(
//         <>
//         <h1>{Deft}</h1>
//         <button onClick={Gad}>on</button>
//         </>
//     )
// }

// export default Farest


function Gads(){
    const[Deft, setDeft] = useState("")
    
    function Sadd(event){
        setDeft(event.target.value)
    }

    return(
        <>
        <input type="text" onChange={Sadd} value={Deft} />
        {Deft  !== ""  && Number(Deft) < 13 && (<h1>you are child</h1>)}
        
        {Number(Deft) >=13 && Number(Deft) <=17 &&(<h1>you are teenegar</h1>)}


        {Number(Deft) >= 18 && (<h1>you are an adelt</h1>)}
        </>
    )
}



export default Gads
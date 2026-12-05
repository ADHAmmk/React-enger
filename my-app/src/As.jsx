import { useState } from "react"

function We(){
const[Rels, setRels] = useState("")
function Add(event){
    setRels(event.target.value) 
}

return(
    <div>
    <input type="text" onChange={Add} />
    <h2>hello {Rels}</h2>
    </div>
)

}

export default We
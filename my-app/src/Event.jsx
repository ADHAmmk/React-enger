
function Event(){
    function Hello (name){
        alert("Hello" + name)
        let Dav = prompt("الاسم")
    }
    return(
        <div>
        <button onClick={ () => Hello()}> Adham</button>
         <button onClick={ () => Hello("Ali")}> Ali</button>
         </div>
    )
}

export default Event
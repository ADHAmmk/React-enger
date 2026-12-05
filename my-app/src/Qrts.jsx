import Dsa from './Casd'
import Student from './Student'



function Go(){
    return(
        <div>
        <Dsa base="Adham"  ags={15}/>
        <Dsa base="Mohamed"  ags={11}/>
        <Dsa base="ali"  ags={10}/>
        <Student name="Adham" />
        </div>

        
    )
}

export default Go

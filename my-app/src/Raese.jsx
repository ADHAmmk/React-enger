import { useState } from 'react'
import './App.css'



const Sav =()=>{
    const[saver, setsaver]= useState(false)
return(
    <div className='Tre'>
   <h1 className='nome'>Add <span className='ccv'>Web site</span></h1> 
   <p className='www'><span className='ttt' onClick={() => setsaver (!saver)}>Adham</span>/web site</p>
   {saver && <p>Hallo a web sit!</p>}
   </div>
)
} 


export default Sav
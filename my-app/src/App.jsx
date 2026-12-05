import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

// function App() {
//   const [cont,setcont] = useState(0)
//   return(
    
//     <div className='sss'>
     
      
//       <button onClick={() => setcont(cont +1)} className='fasd'>+</button>
       
//       <p>{cont}</p>
      
//       <button onClick={() => setcont(cont -1)} className='fasd'>-</button>
//       <button onClick={() => setcont(0)} className='fasd'>reset</button>
      
//     </div>
    
//   )
// }


// export default App


const Asdf = (pops) => {
  
  return(
    <div className='sss'>
      <div className='lne'>
       <h1 className='f'>{pops.name}</h1>
       <p className='ner'>{pops.timer}</p>
        <a className='v'  target="_blank" rel="noopener noreferrer" >{pops.linke}</a>
        <div className='d'>
        <button className='df'>{pops.bottom}</button>
        <button className='df'>{pops.cancel}</button>
        </div>
      </div>
    </div>
  )
}

export default Asdf
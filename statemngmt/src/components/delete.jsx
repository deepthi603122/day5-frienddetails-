import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Item1 from './components/Item1'
import Item2 from './components/Item2'

function App() {

const[arr,Setarr]=useState(["pspk","allu","balayya","chiru"])


function deleteitem(index){
    //console.log(index)
    //arr.splice()
    let newArr=[...arr]
    newArr.splice(index,1)
    console.log(newArr)
    Setarr(newArr)
}

let result=arr.map((item,ind)=>{
  return(
  <li key={ind}>{item}
  {/* <button onClick={deleteitem(ind)}>Delete</button> */}
  {/* <button onClick={function(){
    deleteitem(ind)
  }}>Delete</button> */}

  <button onClick={()=>deleteitem(ind)}>Delete</button>


  </li>
  
  
  )
})


  return (
    <div> 
     <ol>
      {result}
  
     </ol>
      
    </div>

    
  )
}

export default App

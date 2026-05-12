import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Item1 from './components/Item1'
import Item2 from './components/Item2'

function App() {

const[arr,Setarr]=useState([
   {
    id:1,
    name:"Deepthi",
    age:22,
    place:"Hyderabad"
  },

  {
    id:2,
    name:"Sasi",
    age:23,
    place:"Bangalore"
  },

  {
    id:3,
    name:"Ravi",
    age:24,
    place:"Chennai"
  }

])


function deleteitem(index){
    // //console.log(index)
    // //arr.splice()
    // let newArr=[...arr]---------------------------------------------use the splice method(array)
    // newArr.splice(index,1)
    // console.log(newArr)
    // Setarr(newArr)

    //--------------------------do it by filter
    let newArr=arr.filter((item,ind)=>{
      if(index==ind){
        return false 
      }
      return true
    })
    Setarr(newArr)
}

let result=arr.map((item,ind)=>{
  return(
  // <li key={ind}>{item}
  // {/* <button onClick={deleteitem(ind)}>Delete</button> */}
  // {/* <button onClick={function(){
  //   deleteitem(ind)
  // }}>Delete</button> */}

  // <button onClick={()=>deleteitem(ind)}>Delete</button>

  <tr key={ind}>
    <td>{item.id}</td>
    <td>{item.name}</td>
    <td>{item.age}</td>
    <td>{item.place}</td>

    <td><button onClick={()=>deleteitem(ind)}>Delete</button></td>
  </tr>




  
  
  )
})


  return (
    <div> 
     <table border="1">
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Age</th>
        <th>Place</th>
        <th>Action</th>
      </tr>
      {result}
  
     </table>
      
    </div>

    
  )
}

export default App





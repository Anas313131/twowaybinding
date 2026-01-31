import React from 'react'
import { useState } from 'react'



const App = () => {

  const [item, setItem] = useState('')

  const submitle = (e) => {
    e.preventDefault()
    console.log("form submitted by", item);


   

    setItem('') //if we did not write it then the value that will be written on input board will not be clear after the value..
    
  }



  return (
    <div>
      <form onSubmit={(e)=>{submitle(e)}}>
        <input type="text" placeholder="Enter your name" 
        value={item}
        onChange={(e)=>{
          setItem(e.target.value)
          }}/>
        <button>Button</button>
      </form>
    </div>
  )
}

export default App

import React, { useState } from 'react'
import Navbar from './assets/Components/Navbar'
import NewsBoard from './assets/Components/NewsBoard'

function App() {
  const [category,setcategory]=useState("general");
  return (
    <div>
      <Navbar setcategory={setcategory}/>
      <NewsBoard category={category}/>
    </div>
  )
}

export default App
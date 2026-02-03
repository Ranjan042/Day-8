import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import axios from "axios"

function App() {

  const [notes, setNotes] = useState([]);

axios.get('http://localhost:3000/notes').then((res)=>{
  setNotes(res.data.notes)
})
  return (
    <>
      <div className="notes">
       {
        notes.map((note,idx)=>{
           return <div className="note" key={idx}>
          <h1>{note.title}</h1>
          <p>descp</p>
        </div>
        })
       }
      </div>
    </>
  )
}

export default App

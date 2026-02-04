import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import axios from "axios"
import { useEffect } from 'react';

function App() {
  function fetchnotes(){
     axios.get('http://localhost:3000/notes').then((res)=>{
      setNotes(res.data.notes)
    })
  }

  function HandleSubmit(e){
    e.preventDefault();
    
    const {title,descp}=e.target.elements;
    console.log(e.target.elements)
    console.log(title.value,descp.value)

    axios.post("http://localhost:3000/notes",{
      title:title.value,
      description:descp.value
    }).then((res)=>{
      console.log(res);
      fetchnotes()
    })
  }
  function handleDeleteNote(noteid){
      axios.delete("http://localhost:3000/notes/"+noteid).then(res=>{
        console.log(res.data);
        fetchnotes();
      })
  }
  const [notes, setNotes] = useState([]);
  useEffect(()=>{
   fetchnotes()
  },[])

  return (
    <>
      <form className='note-form' onSubmit={HandleSubmit}>
        <input name="title" type="text" placeholder='Enter title' />
        <input name="descp" type="text" placeholder='Enter Description'/>
        <button>Create Notes</button>
      </form>
    
      <div className="notes">
       {
         notes.map((note,idx)=>{
           return <div className="note" key={idx}>
          <h1>{note.title}</h1>
          <p>descp</p>
          <button onClick={()=>{handleDeleteNote(note._id)}}>Delete</button>
        </div>
        })
       }
      </div>
    </>
  )
}

export default App

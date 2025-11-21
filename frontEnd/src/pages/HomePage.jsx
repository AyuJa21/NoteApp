import { useEffect, useState } from "react"
import axios, { Axios } from 'axios'     
import toast from 'react-hot-toast' 

import api from "../lib/axios"
import NavBar from "../components/navbar"
import NoteCard from "../components/NoteCard"  
import RateLimiteUI from "../components/RateLimiteUI"
import NotesNotFound from "../components/NotesNotFound"

const Homepage = () => {
  
  const [isRateLimited, setIsRateLimited] = useState(false);   
  const [notes, setNotes] = useState([]); 
  const [loading, setloading] = useState(true);  

  useEffect(() => {
   const fetchNotes = async () => {
    try {
      const res = await api.get("/notes");     
      console.log(res.data);    
      setNotes(res.data);
      setIsRateLimited(false); 
    } catch (error) { 
      console.log('Error in fetching data');   
      console.log(error); 
      if( error.response?.status === 429){
        setIsRateLimited(true)
      } else{
        toast.error('failed to load')   
      } 
    } finally{
      setloading(false)
    }
   } 

   fetchNotes(); 
  }, []); 
  
  return (
    <div className="min-h-screen">
      <NavBar/> 

      {isRateLimited && <RateLimiteUI/>} 

      <div className="max-w-7xl mx-auto p-4 mt-6"> 
        {loading && <div className="text-center text-primary py-10">Loading Pages...</div>}
      </div> 

      {notes.length === 0 && !isRateLimited && <NotesNotFound />} 

      {notes.length > 0 && !isRateLimited && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"> 
          {notes.map((note) => (
           <NoteCard key={note._id} note={note} setNotes={setNotes} /> 
          )
          )}
          
        </div>
      )}
    </div> 
  )
}  

export default Homepage    
import express, {Router} from "express" 
import {getAllNotes, createNote, updatedNote, deletNote, getNotebyid} from '../controller/notesController.js' 

const router = express.Router();    

router.get("/", getAllNotes) 
router.get("/:id", getNotebyid)  
router.post("/", createNote)  
router.put("/:id",updatedNote)   
router.delete("/:id",deletNote) 

export default router    

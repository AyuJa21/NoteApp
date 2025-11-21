import Note from '../models/notes.js'

export async function getAllNotes(req, res) {
    try {
        const notes = await Note.find().sort({createdAt: -1});  
        res.status(200).json(notes) 
    } catch (error) {
        console.error('Error in getAllNotes controller', error); 
        req.status(500).json({message: 'Internal server error'});
    }
}
 
export async function createNote(req, res){
    try {
        const {title, content} = req.body 
        const note = new Note({title, content});

        const newNote = await note.save();
        res.status(201).json(newNote);
    } catch (error) {
        console.error('Error in createNot controller', error); 
        req.status(500).json({message: 'Internal server error'});
    }
}

export async function updatedNote(req, res){
    try {
        const {title, content} = req.body
        const updateNote = await Note.findByIdAndUpdate(req.params.id, {title, content}, {new: true}) 
        if(!updateNote) return res.status(404).json({message: 'note not found'})

        res.status(200).json(updateNote)
    } catch (error) {
        console.error('Error in updatedNote controller', error);  
        req.status(500).json({message: 'Internal server error'});
    }
}

export async function deletNote(req, res){ 
    try {
        const deletNote = await Note.findByIdAndDelete(req.params.id,) 
        if(!deletNote) return res.status(404).json({message: 'note not found'})
        res.status(200).json({message: 'note deleted successfully'}) 
    } catch (error) {
        console.error('Error in deletNote controller', error); 
        req.status(500).json({message: 'Internal server error'}); 
    }
} 

export async function getNotebyid (req, res){ 
    try {
        const notebyid = await Note.findById(req.params.id);   
        if(!notebyid) return res.status(404).json({message: 'note not found'})
        res.json(notebyid)  
    } catch (error) {
        console.error('Error in getAll controller', error);
        req.status(500).json({message: 'Internal server error'}); 
    }
}    
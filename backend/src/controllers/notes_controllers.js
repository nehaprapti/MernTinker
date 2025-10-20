import Note from "../models/Note.js"; 

export async function getAllNotes(req, res) {
    //res.status(200).send("You just fetched the notes");
    try {
        const notes = await Note.find();
        res.status(200).json(notes);
    } catch (error) {
        console.error("Error in getting all notes", error);
        res.status(500).json({message: "Internal server error"}); 
    }
}

export async function getNoteById(req, res) {
    try {
        const note = await Note.findById(req.params.id);
        if (!note) {
            return res.status(404).json({message: "Note not found"});
        }
        res.status(200).json(note);
    } catch (error) {
        console.error("Error in getting note by ID", error);
        res.status(500).json({message: "Internal server error"});
    }
}

export async function createNotes(req, res) {
    //res.status(201).json("Post request is working");
    try {
        const {title, content} = req.body;
        const newnote = new Note({title, content});
        await newnote.save();
        res.status(201).json({message: "Newnote created successfully"});
    } catch (error) {
        console.error("Error in creating new note",error);
        res.status(500).json({message: "Internal Server Error"});
    }
};

export async function deleteNotes(req,res) {
    //res.status(200).json("Delete request is working");
    try {
        const deleteNote = await Note.findByIdAndDelete(req.params.id);
        if(!deleteNote) {
            return res.status(404).json({message: "Note not found"});
        }
        res.status(200).json({message: "note deleted successfully"});
    } catch (error) {
        console.error("Error in deleting the note", error);
        res.status(500).json({message: "Internal Server Error"}); 
    }
}
export async function updateNotes(req,res) {
    //res.status(200).json("Put request is working");
    try{
        const {title, content} = req.body;
        const updateNote = await Note.findByIdAndUpdate(
            req.params.id,
            {title, content},
            {new: true}
        );
        if(!updateNote) {
            return res.status(404).json({message: "Note not found"});
        }
        res.status(200).json(updateNote);
    } catch (error) {
        console.error("Error in updating the note", error);
        res.status(500).json({message: "Internal Server Error"});
    }
}

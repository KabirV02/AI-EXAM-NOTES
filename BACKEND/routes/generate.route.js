import express from "express"
import isAuth from "../middleware/isAuth.middleware.js";
import { generateNotes } from "../controller/generate.controller.js";
import { getMyNotes, getSingleNotes } from "../controller/notes.controller.js";

const notesRouter = express.Router()

notesRouter.post('/generate-notes',isAuth,generateNotes)
notesRouter.get('/getnotes',isAuth,getMyNotes);
notesRouter.get('/:id',isAuth, getSingleNotes);


export default notesRouter;
import express from "express"
import isAuth from "../middleware/isAuth.middleware.js";
import { pdfDownload } from "../controller/pdf.controller.js";

const pdfRouter = express.Router()

pdfRouter.post('/generate-pdf',isAuth,pdfDownload)

export default pdfRouter;
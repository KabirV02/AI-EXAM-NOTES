import express from "express"
import isAuth from "../middleware/isAuth.middleware.js"
import { createCreditsOrder } from "../controller/credits.controller.js";

const creditRouter = express.Router()
creditRouter.post('/order',isAuth,createCreditsOrder)

export default creditRouter;
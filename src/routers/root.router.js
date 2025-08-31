import express from "express"
import appfoodRouter from "./appfood.router"

const rootRouter = express.Router()

rootRouter.use("/appfood", appfoodRouter)

export default rootRouter
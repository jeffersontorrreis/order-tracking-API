import express from "express"
import "express-async-errors"
import { router } from "./routes"
import { errorHANDling } from "./middlewares/error-handling"

const app = express()

app.use(express.json())

app.use(router)

app.use(errorHANDling)

export { app }
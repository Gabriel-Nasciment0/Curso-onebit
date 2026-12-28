import express from "express"
import { sequelize } from "./database"
import { router } from "./routes"
import { adminJs, adminJsRouter } from "./adminjs"
import cors from "cors"

const app = express()

app.use(cors())

app.use(express.static("public"))

app.use(express.json())

app.use(router)

app.use(adminJs.options.rootPath, adminJsRouter)

const PORT = process.env.PORT || 3000

// Inicialização do servidor

app.listen(PORT, async () => {
    await sequelize.authenticate().then(() => {
        console.log("DB connection successfull.")
    })

    console.log(`Server running at http://localhost:${PORT}`)
    console.log(`AdminJS available at http://localhost:${PORT}/admin`)
})

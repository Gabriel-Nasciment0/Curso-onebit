import express from "express"
import { sequelize } from "./database"
import { router } from "./routes"
import { adminJs, adminJsRouter } from "./adminjs"

const app = express()

// Arquivos estáticos
app.use(express.static("public"))

// Rotas dos controladores
app.use(router)

// Rotas do AdminJS
app.use(adminJs.options.rootPath, adminJsRouter)

// Porta do servidor
const PORT = process.env.PORT || 3000

// Inicialização do servidor

const startServer = async () => {
    try {
        await sequelize.authenticate()
        console.log("Database connection successful")

        const server = app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`)
            console.log(`AdminJS available at http://localhost:${PORT}/admin`)
        })

        return server
    } catch (error) {
        console.error("Server initialization failed:", error)
        process.exit(1)
    }
}

startServer()

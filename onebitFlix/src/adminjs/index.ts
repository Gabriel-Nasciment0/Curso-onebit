import AdminJS from "adminjs"
import AdminJSExpress from "@adminjs/express"
import * as AdminJSSequelize from "@adminjs/sequelize"

import { adminJsResources } from "./resources"

import { User } from "../models"
import bcrypt from "bcrypt"
import { locale } from "./locale"

// Registro do adapter Sequelize
AdminJS.registerAdapter({
    Resource: AdminJSSequelize.Resource,
    Database: AdminJSSequelize.Database,
})

// Configuração do painel administrativo
export const adminJs = new AdminJS({
    rootPath: "/admin",

    resources: adminJsResources,
    locale: locale,

    branding: {
        companyName: "OneBitFlix",

        logo: "/logoOnebitflix.svg",

        theme: {
            colors: {
                primary100: "#ff0043",
                primary80: "#ff1a57",
                primary60: "#ff3369",
                primary40: "#ff4d7c",
                primary20: "#ff668f",

                grey100: "#151515",
                grey80: "#333333",
                grey60: "#4d4d4d",
                grey40: "#666666",
                grey20: "#dddddd",

                filterBg: "#333333",
                accent: "#151515",
                hoverBg: "#151515",
            },
        },
    },
})

// Criação das rotas do AdminJS
export const adminJsRouter = AdminJSExpress.buildAuthenticatedRouter(
    adminJs,
    {
        authenticate: async (email, password) => {
            const user = await User.findOne({ where: { email } })

            if (!user) {
                console.log("[AUTH] Usuário não encontrado para:", email)
                return false
            }

            if (user.role !== "admin") {
                console.log("[AUTH] Role inválida:", user.role)
                return false
            }

            const matched = await bcrypt.compare(password, user.password)
            console.log(
                "[AUTH] bcrypt.compare:",
                matched,
                "| hashPrefix:",
                user.password?.slice(0, 7),
            )

            if (matched) {
                return user
            }

            return false
        },
        cookiePassword: "senha-do-cookie",
    },
    null,
    {
        resave: false,
        saveUninitialized: false,
    },
)

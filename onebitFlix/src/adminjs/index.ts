import AdminJS from "adminjs"
import AdminJSSequelize from "@adminjs/sequelize"
import AdminJSExpress from "@adminjs/express"

import { sequelize } from "../database"
import { adminJsResources } from "./resources"

import { dashboardOptions } from "./dashboard"
import { brandingOptions } from "./branding"
import { authtenticationOptions } from "./authentication"

AdminJS.registerAdapter(AdminJSSequelize)

export const adminJs = new AdminJS({
    databases: [sequelize],
    rootPath: "/admin",
    resources: adminJsResources,
    branding: brandingOptions,
    locale: {
        language: "pt-BR",
        translations: {},
    },
    dashboard: dashboardOptions,
})

export const adminJsRouter = AdminJSExpress.buildAuthenticatedRouter(
    adminJs,
    authtenticationOptions,
    null,
    {
        resave: false,
        saveUninitialized: false,
    },
)

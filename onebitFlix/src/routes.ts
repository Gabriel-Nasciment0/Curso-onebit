import express from "express"
import { categoriesController } from "./controllers/categoriesController"
import { coursesController } from "./controllers/courseController"
import { episodesController } from "./controllers/episodesController"
import { favoritesController } from "./controllers/favoritesController"
import { authController } from "./controllers/authController"
import { likesController } from "./controllers/likesController"
import { usersController } from "./controllers/usersController"

import { ensureAuth, ensureAuthViaQuery } from "./middlewares/auth"

const router = express.Router()
// Categorias
router.get("/categories", ensureAuth, categoriesController.index)
router.get("/categories/:id", ensureAuth, categoriesController.show)
// Cursos
router.get("/courses/featured", ensureAuth, coursesController.featured)
router.get("/courses/popular", ensureAuth, coursesController.popular)
router.get("/courses/newest", coursesController.newest)
router.get("/courses/search", ensureAuth, coursesController.search)
router.get("/courses/:id", ensureAuth, coursesController.show)
// Episodios
router.get("/episodes/stream", ensureAuthViaQuery, episodesController.stream)
// Autenticar
router.post("/auth/register", authController.register)
router.post("/auth/login", authController.login)
// Favoritos
router.get("/favorites", ensureAuth, favoritesController.index)
router.post("/favorites", ensureAuth, favoritesController.save)
router.delete("/favorites", ensureAuth, favoritesController.delete)
// Curtidas
router.post("/likes", ensureAuth, likesController.save)
router.delete("/likes/:id", ensureAuth, likesController.delete)
// Progresso
router.get("/episodes/stream", ensureAuthViaQuery, episodesController.stream)
router.get(
    "/episodes/:id/watchTime",
    ensureAuth,
    episodesController.getWatchTime,
)
router.post(
    "/episodes/:id/watchTime",
    ensureAuth,
    episodesController.setWatchTime,
)

router.get("/users/current", ensureAuth, usersController.show)
router.get("/users/current/watching", ensureAuth, usersController.watching)
router.put("/users/current", ensureAuth, usersController.update)
router.put(
    "/users/current/password",
    ensureAuth,
    usersController.updatePassword,
)

export { router }

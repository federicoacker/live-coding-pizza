import { response, Router } from "express";
import menu from "../data/menu.js";
import pizzaController from "../controllers/pizzas.js";


const router = Router();

router.get("/", pizzaController.index)

router.get("/:id", pizzaController.show)

router.post("/", pizzaController.store)

router.put("/:id", pizzaController.update)

router.patch("/:id", pizzaController.modify)

router.delete("/:id", pizzaController.destroy)

export default router;
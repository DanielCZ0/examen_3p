import { Router } from "express";
import { CategoryController } from "../controllers/category.controller.ts";
const categoryController = new CategoryController();

export class UserRoutes {
    static get router(): Router {
        const router = Router();
        router.get('/', categoryController.getCategory);
        router.post('/', categoryController.createCategory);
        return router;
    }
}   
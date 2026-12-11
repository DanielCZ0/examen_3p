
import  type { Request, Response } from "express";
import { Category } from "../models/index.ts";

export class CategoryController {
  public async getCategory(req:Request, res: Response) {
    try {
      const users = await User.findAll();
      res.json(users.map(u => UserResponseDTO.create(u)));
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "internal server error" });
    }
  }


  public async createCategory(req: Request, res: Response) {
    try {
      const category = await Category.create(req.body);
      if (!name || !description) {
        return res.status(400).json({ message: "obligatory field missing" });
      }
      if (!name ) {
        return res.status(409).json({ message: "name already exists" });
      }
      res.status(201).json({ message: 
        data: id,
        name,
        description,
       });
    } catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }

}

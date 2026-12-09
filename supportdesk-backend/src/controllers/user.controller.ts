import { NextFunction, Request, Response } from "express";
import { createAgent } from "../services/user.service";
import { validateAgent } from "../validators/user.validator";

export async function handleCreateAgent(req: Request, res: Response, next: NextFunction) {
  try {
    const { name, email, password } = validateAgent(req.body);
    const agent = await createAgent(name, email, password);
    res.status(201).json({ user: agent });
  } catch (error) {
    next(error);
  }
}

import { NextFunction, Request, Response } from "express";
import { login, getCurrentUser } from "../services/auth.service";
import { validateLogin } from "../validators/auth.validator";

export async function handleLogin(req: Request, res: Response, next: NextFunction) {
  try {
    const { email, password } = validateLogin(req.body);
    const result = await login(email, password);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

export async function handleMe(req: Request, res: Response, next: NextFunction) {
  try {
    const user = await getCurrentUser(req.user!.id);
    res.status(200).json({ user });
  } catch (error) {
    next(error);
  }
}

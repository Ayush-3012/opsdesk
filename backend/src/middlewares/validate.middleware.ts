import * as z from "zod";
import type { NextFunction, Request, Response } from "express";

export const validate = (schema: z.ZodType) => (req: Request, res: Response, next: NextFunction) => {
    const parsed = schema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({ errors: parsed.error.issues });
    }

    req.body = parsed.data;
    next();
  };

export const validateParams = (schema: z.ZodType) =>
  (req: Request, res: Response, next: NextFunction) => {
    const parsed = schema.safeParse(req.params);

    if (!parsed.success) {
      return res.status(400).json({ errors: parsed.error.issues });
    }
    next();
  };
  
export const validateQuery = (schema: z.ZodType) => 
  (req: Request, res: Response, next: NextFunction) => {
    const parsed = schema.safeParse(req.query);

    if (!parsed.success) {
      return res.status(400).json({ errors: parsed.error.issues });
    }
    next();
  }
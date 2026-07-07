import { Request, Response, NextFunction } from "express";

/**
 * Wraps async controller functions to automatically catch errors
 * and pass them to the Express error handler.
 *
 * Usage:
 *   router.get("/", asyncWrapper(myController.getAll));
 */
export const asyncWrapper = (
  fn: (req: Request, res: Response, next: NextFunction) => Promise<void>
) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

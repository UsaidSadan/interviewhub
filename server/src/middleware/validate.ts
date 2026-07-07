import { Request, Response, NextFunction } from "express";
import { ZodSchema, ZodError } from "zod";
import { ApiError } from "../utils/ApiError";
import { HttpStatus } from "../constants/httpStatus";
import { Messages } from "../constants/messages";

/**
 * Validation middleware factory.
 * Validates request body, query, or params against a Zod schema.
 *
 * Usage:
 *   router.post("/", validate(signupSchema), controller.signup);
 */
export const validate = (
  schema: ZodSchema,
  source: "body" | "query" | "params" = "body"
) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    try {
      const parsed = schema.parse(req[source]);
      // Replace with parsed (coerced/transformed) values
      req[source] = parsed;
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const formattedErrors = error.errors.map((err) => ({
          field: err.path.join("."),
          message: err.message,
        }));

        next(
          new ApiError(
            HttpStatus.UNPROCESSABLE_ENTITY,
            Messages.VALIDATION_ERROR,
            formattedErrors
          )
        );
        return;
      }
      next(error);
    }
  };
};

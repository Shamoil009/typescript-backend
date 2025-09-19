import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';

export const ISSMErrorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err);

  if (err instanceof ZodError) {
    return res.status(400).json({ message: 'Validation error', issues: err.errors });
  }

  if (err.name === 'ValidationError') {
    // Mongoose validation
    return res.status(400).json({ message: 'Validation error', errors: err.errors });
  }

  // default
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';
  return res.status(status).json({ message });
};


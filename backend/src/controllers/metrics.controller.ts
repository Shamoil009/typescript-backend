import { Request, Response, NextFunction } from "express";
import { MetricsModel } from "../models/metrics.model";

export const ISSMGetMetrics = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const latest = await MetricsModel.findOne().sort({ computedAt: -1 }).lean();
    if (!latest)
      return res.status(404).json({ message: "No metrics computed yet" });
    return res.json(latest);
  } catch (err) {
    next(err);
  }
};

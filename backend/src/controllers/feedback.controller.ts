import { Request, Response, NextFunction } from "express";
import { FeedbackModel } from "../models/feedback.model";
import {
  createFeedbackSchema,
  replaceFeedbackSchema,
  patchFeedbackSchema,
} from "../dto/feedback.dto";
import mongoose from "mongoose";

export const ISSMCreateFeedback = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const parsed = createFeedbackSchema.parse(req.body);
    const created = await FeedbackModel.create(parsed);
    return res.status(201).json(created);
  } catch (err) {
    next(err);
  }
};

export const ISSMGetFeedbackList = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const page = Math.max(parseInt(String(req.query.page || "1")), 1);
    const limit = Math.max(parseInt(String(req.query.limit || "10")), 1);
    const rating = req.query.rating
      ? parseInt(String(req.query.rating))
      : undefined;
    const name = req.query.name ? String(req.query.name) : undefined;

    const filter: any = {};
    if (!isNaN(Number(rating))) filter.rating = rating;
    if (name) filter.name = { $regex: name, $options: "i" };

    const total = await FeedbackModel.countDocuments(filter);
    const data = await FeedbackModel.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    return res.json({ data, page, limit, total });
  } catch (err) {
    next(err);
  }
};

export const ISSMReplaceFeedback = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ message: "Invalid id" });

    const parsed = replaceFeedbackSchema.parse(req.body);
    const updated = await FeedbackModel.findByIdAndUpdate(id, parsed, {
      new: true,
      overwrite: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: "Not found" });
    return res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
};

export const ISSMUpdateFeedback = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ message: "Invalid id" });

    const parsed = patchFeedbackSchema.parse(req.body);
    const updated = await FeedbackModel.findByIdAndUpdate(id, parsed, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: "Not found" });
    return res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
};

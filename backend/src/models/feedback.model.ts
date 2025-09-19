import mongoose, { Document, Schema } from "mongoose";

export interface IFeedback extends Document {
  name: string;
  comment: string;
  rating: number;
  createdAt: Date;
  updatedAt: Date;
}

const FeedbackSchema = new Schema<IFeedback>(
  {
    name: { type: String, required: true },
    comment: { type: String, required: true, maxlength: 1000 },
    rating: { type: Number, required: true, min: 1, max: 5 },
  },
  { timestamps: true }
);

export const FeedbackModel = mongoose.model<IFeedback>(
  "Feedback",
  FeedbackSchema
);

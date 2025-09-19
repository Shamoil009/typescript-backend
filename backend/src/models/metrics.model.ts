import mongoose, { Document, Schema } from "mongoose";

export interface IMetrics extends Document {
  averageRating: number;
  counts: { [rating: string]: number }; 
  computedAt: Date;
}

const MetricsSchema = new Schema<IMetrics>({
  averageRating: { type: Number, required: true },
  counts: { type: Schema.Types.Mixed, required: true },
  computedAt: { type: Date, required: true, default: Date.now },
});

export const MetricsModel = mongoose.model<IMetrics>("Metrics", MetricsSchema);

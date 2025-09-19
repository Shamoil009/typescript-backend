import cron from "node-cron";
import { FeedbackModel } from "../models/feedback.model";
import { MetricsModel } from "../models/metrics.model";

export const ISSMAggregateMetrics = async () => {
  const pipeline = [
    {
      $group: {
        _id: "$rating",
        count: { $sum: 1 },
        avg: { $avg: "$rating" }, 
      },
    },
    { $sort: { _id: 1 } },
  ];

  const countsRaw = await FeedbackModel.aggregate([
    { $group: { _id: "$rating", count: { $sum: 1 } } },
    { $sort: { _id: 1 } },
  ]);

  const totalDocs = await FeedbackModel.countDocuments();
  const totalSumDoc = await FeedbackModel.aggregate([
    { $group: { _id: null, totalSum: { $sum: "$rating" } } },
  ]);
  const totalSum = totalSumDoc[0]?.totalSum || 0;
  const averageRating = totalDocs > 0 ? totalSum / totalDocs : 0;

  const counts: { [k: string]: number } = {
    "1": 0,
    "2": 0,
    "3": 0,
    "4": 0,
    "5": 0,
  };
  countsRaw.forEach((r: any) => {
    counts[String(r._id)] = r.count;
  });

  const metrics = await MetricsModel.create({
    averageRating: Number(averageRating.toFixed(3)),
    counts,
    computedAt: new Date(),
  });

  return metrics;
};

export const ISSMScheduleAgg = (cronExpr: string) => {
  const task = cron.schedule(cronExpr, async () => {
    try {
      await ISSMAggregateMetrics();
      console.log("ISSM: Aggregated metrics at", new Date().toISOString());
    } catch (err) {
      console.error("ISSM: Error during metrics aggregation", err);
    }
  });

  return task;
};

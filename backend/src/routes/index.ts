import { Router } from "express";
import * as feedbackCtrl from "../controllers/feedback.controller";
import * as metricsCtrl from "../controllers/metrics.controller";

const router = Router();

// feedback
router.post("/api/feedback", feedbackCtrl.ISSMCreateFeedback);
router.get("/api/feedback", feedbackCtrl.ISSMGetFeedbackList);
router.put("/api/feedback/:id", feedbackCtrl.ISSMReplaceFeedback);
router.patch("/api/feedback/:id", feedbackCtrl.ISSMUpdateFeedback);

// metrics
router.get("/api/metrics", metricsCtrl.ISSMGetMetrics);

export default router;

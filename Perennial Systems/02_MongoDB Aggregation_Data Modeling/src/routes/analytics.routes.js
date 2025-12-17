import express from "express";
import { monthlySalesReport, customerSegmentation } from "../controllers/analytics.controller.js";

const router = express.Router();

// Monthly Sales Report
router.get("/monthly-sales", monthlySalesReport);

// Customer Segmentation
router.get("/customer-segmentation", customerSegmentation);

export default router;

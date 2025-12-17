import Order from "../models/order.model.js";
import User from "../models/user.model.js";
import Product from "../models/product.model.js";

// Monthly Sales Report
export const monthlySalesReport = async (req, res) => {
  try {
    const pipeline = [
      {
        $match: {
          status: "completed",
          orderDate: { $gte: new Date(new Date().setMonth(new Date().getMonth() - 6)) }
        }
      },
      { $unwind: "$items" },
      {
        $group: {
          _id: { month: { $month: "$orderDate" }, year: { $year: "$orderDate" } },
          totalRevenue: { $sum: "$items.price" },
          totalOrders: { $sum: 1 },
          topProducts: { $push: { productId: "$items.productId", quantity: "$items.quantity" } },
          avgOrderValue: { $avg: "$totalAmount" }
        }
      },
      {
        $project: {
          month: "$_id.month",
          year: "$_id.year",
          totalRevenue: 1,
          totalOrders: 1,
          topProducts: { $slice: ["$topProducts", 5] },
          avgOrderValue: 1
        }
      },
      { $sort: { year: 1, month: 1 } }
    ];

    const result = await Order.aggregate(pipeline);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Customer Segmentation
export const customerSegmentation = async (req, res) => {
  try {
    const pipeline = [
      { $match: { status: "completed" } },
      {
        $group: {
          _id: "$userId",
          totalSpent: { $sum: "$totalAmount" },
          orderCount: { $sum: 1 },
          avgOrderValue: { $avg: "$totalAmount" }
        }
      },
      { $match: { totalSpent: { $gt: 50000 } } },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "userDetails"
        }
      },
      { $unwind: "$userDetails" },
      { $sort: { totalSpent: -1 } }
    ];

    const result = await Order.aggregate(pipeline);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

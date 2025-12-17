app.get("/api/dashboard", async (req, res) => {
  const userId = req.user.id;

  try {
    // Parallel execution for independent queries
    const [user, orders, recommendations] = await Promise.all([
      User.findById(userId).select("name email"), // only necessary fields
      Order.find({ userId }).populate({
        path: "items.productId", // ✅ populate product info in a single query
        select: "name price category imageUrl",
      }),
      getRecommendations(userId), // external API call
    ]);

      // Transform orders if needed
      const ordersWithProducts = orders.map((order) => ({
        ...order.toObject(), // converts it into a plain JavaScript object.
        items: order.items.map((item) => ({
          product: item.productId, // populated product
          quantity: item.quantity,
          price: item.price,
        })),
      }));

    res.json({
      user,
      orders: ordersWithProducts,
      recommendations,
    });
  } catch (error) {
    res.status(500).json({ msg: "Dashboard fetch failed", error: true });
  }
});


// Best Practices:

// Use populate to avoid N+1 queries.

// Use Promise.all for parallel independent fetches.

// Only fetch required fields.

// Implement caching for frequently accessed data.
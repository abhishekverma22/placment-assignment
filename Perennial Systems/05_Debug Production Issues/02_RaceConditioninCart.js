app.post("/api/products/:id/purchase", async (req, res) => {
  const product = await Product.findOneAndUpdate(
    { _id: req.params.id, stock: { $gt: 0 } }, //   condition
    { $inc: { stock: -1 } },                 // atomic update
    { new: true }
  );

  if (!product) {
    return res.status(400).json({ msg: "Out of stock" });
  }

  res.json({ success: true, product });
});


/**
 * Issues:

Stock check and update happen in separate calls → multiple users can buy last item.

Frontend state alone cannot prevent overselling.

Leads to inconsistent data when multiple users act simultaneously.
  

 */



// Best Practices:

// Always enforce stock checks server-side.

// Use atomic DB operations ($inc, transactions).

// Handle errors gracefully in frontend.

// Disable UI buttons when stock is zero for better UX.
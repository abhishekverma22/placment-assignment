const activeConnections = new Map();

app.get("/api/stream-data", (req, res) => {
  const userId = req.user.id;

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  const intervalId = setInterval(() => {
    res.write(`data: ${JSON.stringify({ time: new Date() })}\n\n`);
  }, 1000);

  //  Store connection reference
  activeConnections.set(userId, { res, intervalId });

  // Cleanup when client disconnects (tab close, network loss)
  req.on("close", () => {
    clearInterval(intervalId); // stops memory leak
    activeConnections.delete(userId); // removes stale connection
  });
});

app.post("/api/logout", (req, res) => {
  const userId = req.user.id;

  // Explicit cleanup on logout
  const connection = activeConnections.get(userId);
  if (connection) {
    clearInterval(connection.intervalId);
    activeConnections.delete(userId);
  }

  res.json({ success: true });
});

/**
 * Issues:
 - intervalId is never cleared
 -connection is never removed from Map
 -when browser closes, server keeps interval running
 -leads to memory leak

 */

/**
 Best Practices:

 Always clean up intervals, timers, or subscriptions when clients disconnect.

 Use req.on('close') to detect abrupt disconnects.

 Avoid storing unnecessary references in memory.
  */

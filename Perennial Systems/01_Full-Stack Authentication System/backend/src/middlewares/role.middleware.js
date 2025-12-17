const requireRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        msg: "Access denied",
        success: false,
        error: true,
      });
    }
    next();
  };
};

export default requireRole;

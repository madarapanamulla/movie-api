export default function authorize(requiredRole) {
  return (req, res, next) => {
    // Check whether the user has the required role
    if (!req.user || req.user.role !== requiredRole) {
      return res.status(403).json({
        error: {
          code: "FORBIDDEN",
          message: "You do not have permission to perform this action"
        }
      });
    }

    next();
  };
}
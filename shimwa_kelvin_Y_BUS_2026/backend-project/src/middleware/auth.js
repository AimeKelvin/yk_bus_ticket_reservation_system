export function requireAuth(req, res, next) {
  if (!req.session.user) return res.status(401).json({ success: false, message: 'Unauthorized. Please login.' });
  next();
}
export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.session.user) return res.status(401).json({ success: false, message: 'Unauthorized. Please login.' });
    if (!roles.includes(req.session.user.userrole)) return res.status(403).json({ success: false, message: 'Forbidden.' });
    next();
  };
}

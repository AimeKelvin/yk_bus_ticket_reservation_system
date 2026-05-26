export function notFound(req, res) { res.status(404).json({ success: false, message: `Route not found: ${req.originalUrl}` }); }
export function errorHandler(err, req, res, next) {
  console.error(err);
  if (err?.issues) return res.status(400).json({ success: false, message: 'Validation error', errors: err.issues });
  if (err?.code === 'ER_DUP_ENTRY') return res.status(409).json({ success: false, message: 'Duplicate record. Seat may already be booked or plate number exists.' });
  res.status(500).json({ success: false, message: 'Internal server error' });
}

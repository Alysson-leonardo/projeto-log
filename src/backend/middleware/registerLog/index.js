export function RegisterLog(req, resp, next) {
  if (!req.info.status) {
    return resp
      .status(400)
      .json({ message: req.info.message + " registrou o log de erro" });
  }
  next();
}

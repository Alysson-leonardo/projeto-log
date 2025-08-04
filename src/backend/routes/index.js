import { Router } from "express";
import { controller } from "../controller/index.js";
import { middlewares } from "../middleware/index.js";
const router = Router();
router.post(
  "/login",
  middlewares.InputData,
  middlewares.RegisterLog,
  (req, resp) => {
    controller.Login(req, resp);
  }
);
export default router;

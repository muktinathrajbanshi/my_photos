import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";

const mediaRouter = Router();

mediaRouter.use(requireAuth);

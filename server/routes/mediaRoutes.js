import { Router } from "express";
import { requireAuth } from "../middleware/auth";

const mediaRouter = Router();

mediaRouter.use(requireAuth);

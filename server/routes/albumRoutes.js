import { Router } from "express";
import { requireAuth } from "../middleware/auth";

const albumRouter = Router();

albumRouter.use(requireAuth);

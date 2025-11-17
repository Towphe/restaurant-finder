import checkAuth from "../middleware/authHandler.js";
import { agentController } from "../controllers/agent.js";
import { Router } from "express";

const agentRouter = Router();

agentRouter.get(
    '/execute',
    checkAuth,
    agentController.execute
);

export default agentRouter;
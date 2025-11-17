import { agentService, AgentService } from "../services/agent.js";
import errors from "../constants/errors.js";
import { AppError } from "../types/error.js";
import { Request, Response } from "express";

export class AgentController {
    private agentService: AgentService;

    constructor (_agentService: AgentService) {
        this.agentService = _agentService;
    }

    public execute = async (req: Request, res: Response) => {
        const message = req.query.message;

        if (!message && typeof(message) !== "string") {
            const {responseCode, errorCode} = errors['0003'];
            throw new AppError(responseCode, errorCode, 'Missing message. Please enter a message.')
        }

        const result = await this.agentService.generate(message as string);
        
        res.json(result);
    }
}

export const agentController = new AgentController(agentService);
import express, { Request, Response } from 'express';
import config from './config/config.js';
import handleError from './middleware/errorHandler.js';
import agentRouter from './routes/agent.js';

const app = express();

app.use(express.json());

app.get('/health', (_:Request, res: Response) => {
    res.json({
        status: 'up'
    });
})

app.use('/api', agentRouter);

app.use(handleError)

app.listen(config.port, () => {
    console.log(`Server running on port ${config.port}`);
})

export default app;
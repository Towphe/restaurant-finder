import express, { Request, Response } from 'express';
import config from './config/config.js';
import handleError from './middleware/errorHandler.js';
import { AppError } from './types/error.js';
import errors from './constants/errors.js';

const app = express();

app.use(express.json());

app.get('/health', (_:Request, res: Response) => {
    res.json({
        status: 'up'
    });
})

app.use(handleError)

app.listen(config.port, () => {
    console.log(`Server running on port ${config.port}`);
})

export default app;
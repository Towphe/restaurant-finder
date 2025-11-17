import errors from '../constants/errors.js';
import { AppError } from '../types/error.js';
import dotenv from 'dotenv';

dotenv.config()

function checkEnvVarExistence(envVar: string | undefined): string {
    if (!envVar) {
        const {responseCode, errorCode, defaultMessage} = errors['9999'];
        throw new AppError(responseCode, errorCode, defaultMessage);
    }

    return envVar;
}

interface Config {
    port: number;
    nodeEnv: string;
    llmModel: string;
    llmKey: string;
    fourSquareAPIURL: string;
    fourSquareBearerToken: string
}

const config: Config = {
    port: Number(process.env.PORT) || 3001,
    nodeEnv: process.env.NODE_ENV || 'dev',
    llmModel: checkEnvVarExistence(process.env.LLM_MODEL),
    llmKey: checkEnvVarExistence(process.env.GEMINI_API_KEY),
    fourSquareAPIURL: checkEnvVarExistence(process.env.FOURSQUARE_API_URL),
    fourSquareBearerToken: checkEnvVarExistence(process.env.FOURSQUARE_BEARER)
}

export default config;
import dotenv from 'dotenv';

dotenv.config()

function checkEnvVarExistence(envVar: string | null): string {
    if (!envVar) {
        throw new Error('');    // change later
    }

    return envVar;
}

interface Config {
    port: number;
    nodeEnv: string;
}

const config: Config = {
    port: Number(process.env.PORT) || 3001,
    nodeEnv: process.env.NODE_ENV || 'dev'
}

export default config;
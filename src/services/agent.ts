import errors from "../constants/errors.js";
import { queryLLM } from "../ai/llm.js";
import commands from "../constants/commands.js";
import { AppError } from "../types/error.js";
import { PlaceDetailsSchema, PlaceSearchArguments, PlaceSearchArgumentsSchema } from "../types/placeSchema.js";
import config from "../config/config.js";

export class AgentService {
    constructor () {}

    async identifyQueryType(message: string) {
        const prompt = message;
        const systemInstruction = `
        You are a query classifier. Your task is to classify messages strictly according to the following types:

        ${commands.map(command => {
            return `- ${command.name}: ${command.description}`
        }).join('\n')}

        If a message does not adhere to any of the provided types, simply return a blank string (like "").
        `;

        const result = await queryLLM(prompt, systemInstruction);

        if (!result || result === '') {
            const {responseCode, errorCode, defaultMessage} = errors['0003'];
            throw new AppError(responseCode, errorCode, "Sorry. The system can't handle the message.");
        }

        return result;
    }

    async generatePlaceSearchRequestBody(message: string) {
        const prompt = message;
        const systemInstruction = `
        You are an information extractor. From the provided message, extract the following restaurant query information:
        
        - query: A string to be matched against all content for this place, including but not limited to venue name, category, telephone number, taste, and tips.
        - near: A string naming a locality in the world (e.g., "Chicago, IL"). If the value is not geocodable, returns an error. Global search results will be omitted.
        - min_price: Restricts results to only those places within the specified price range. Valid values range between 1 (most affordable) to 4 (most expensive), inclusive.
        - max_price: Restricts results to only those places within the specified price range. Valid values range between 1 (most affordable) to 4 (most expensive), inclusive.
        - open_now: Restricts results to only those places that are open now.
        - sort: Specifies the order in which results are listed. Set to "RELEVANCE" by default.
        - limit: The number of results to return, up to 50. Defaults to 10.

        Format the query information as a JSON string. Return a JSON string that can be parsed by Javascript. Do not include line breaks nor a "\`\`\`json" header at the start of the JSON string.
        `

        const result = await queryLLM(prompt, systemInstruction);

        if (!result || result === '') {
            const {responseCode, errorCode, defaultMessage} = errors['0004'];
            throw new AppError(responseCode, errorCode, defaultMessage);
        }

        console.log(result)

        return result;
    }

    async searchPlaces(query: PlaceSearchArguments) {
        const searchParams = new URLSearchParams(
            Object.fromEntries(
                Object.entries(query).map(([key, value]) => [key, value !== undefined ? String(value) : ""])
            )
        );
        const options = {
            method: 'GET',
            headers: {
                accept: 'application/json',
                'X-Places-Api-Version': '2025-06-17',
                'Authorization': `Bearer ${config.fourSquareBearerToken}`
            }
        }

        const res = await fetch(
            `${config.fourSquareAPIURL}/places/search?${searchParams.toString()}`,
            options
        )

        if (!res.ok) {
            const {responseCode, errorCode, defaultMessage} = errors['9999'];
            throw new AppError(responseCode, errorCode, "Unknown error occured while calling FourSquaces API")
        }

        const rawData = await res.json();

        const data = PlaceDetailsSchema.parse(rawData);

        return data.results.map((place) => ({
            name: place.name,
            address: place.location.formatted_address,
            type: place.categories.map(category => category.name).join(", "),
            rating: place.rating ?? null,
            operating_hours: place.hours?.display ?? null,
            website: place.website ?? null,
            tel: place.tel,
            socials: place.social_media
        }));
    }

    async generate(message: string) {
        const type = await this.identifyQueryType(message);

        switch (type) {
            case 'restaurant_search':
                const queryStr = await this.generatePlaceSearchRequestBody(message);

                const query = PlaceSearchArgumentsSchema.parse(JSON.parse(queryStr));

                return this.searchPlaces(query);
            default:
                // it is impossible for the runtime to reach this because invalid query types are already handled by `identifyQueryType`
                break;
        }
    }
}

export const agentService = new AgentService();
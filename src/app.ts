import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { config } from './config/app.configs';

export const lambdaHandler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
    return {
        statusCode: 200,
        body: JSON.stringify({
            message: 'Welcome',
        }),
    };
};

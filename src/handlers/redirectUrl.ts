import {
  APIGatewayProxyEvent,
  APIGatewayProxyResult,
} from 'aws-lambda';
import { fetchLongUrl, incrementUrlClickCount } from '../services/url.service';

export const handler = async (
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> => {
  try {
    const code = event.pathParameters?.code;

    if (!code) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: 'Short code is required',
        }),
      };
    }

    const url = await fetchLongUrl(code);

    if (!url) {
      return {
        statusCode: 404,
        body: JSON.stringify({
          message: 'URL not found',
        }),
      };
    }
    
    // Analytics is non-critical for redirect functionality.
    // In the future, this can be moved to an asynchronous processing pipeline (e.g. SQS/EventBridge).
    void incrementUrlClickCount(code).catch((error) => {
      console.error(
        `Failed to increment click count for shortCode=${code}`,
        error,
      );
    });

    return {
      statusCode: 302,
      headers: {
        Location: url.longUrl,
      },
      body: '',
    };
  } catch (error) {
    console.error('Redirect URL failed', error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        message: 'Internal server error',
      }),
    };
  }
};

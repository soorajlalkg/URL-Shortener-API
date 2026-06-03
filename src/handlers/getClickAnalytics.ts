import {
  APIGatewayProxyEvent,
  APIGatewayProxyResult,
} from 'aws-lambda';

import { fetchLongUrl } from '../services/url.service';

export const handler = async (
  event: APIGatewayProxyEvent,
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

    const analytics = await fetchLongUrl(code);

    if (!analytics) {
      return {
        statusCode: 404,
        body: JSON.stringify({
          message: 'URL not found',
        }),
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({
        shortCode: analytics.shortCode,
        longUrl: analytics.longUrl,
        clickCount: analytics.clickCount ?? 0,
        createdAt: analytics.createdAt,
        lastAccessedAt: analytics.lastAccessedAt,
      }),
    };
  } catch (error) {
    console.error('Failed to fetch analytics', error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        message: 'Internal server error',
      }),
    };
  }
};

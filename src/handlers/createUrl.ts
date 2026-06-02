import {
  APIGatewayProxyEvent,
  APIGatewayProxyResult
} from 'aws-lambda';

import { createShortUrl } from '../services/url.service';

export const handler = async (
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> => {

  const body = JSON.parse(
    event.body || '{}'
  );

  if (!body.longUrl) {
    return {
      statusCode: 400,
      body: JSON.stringify({
        message: 'longUrl is required'
      })
    };
  }

  const shortCode =
    await createShortUrl(body.longUrl);

  return {
    statusCode: 201,
    body: JSON.stringify({
      shortCode
    })
  };
};

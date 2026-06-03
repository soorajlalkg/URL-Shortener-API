import { PutCommand, GetCommand, UpdateCommand } from '@aws-sdk/lib-dynamodb';
import { db } from '../shared/dynamodb';
import { config } from '../config/app.configs';

export async function saveUrl(
  shortCode: string,
  longUrl: string
) {
  await db.send(
    new PutCommand({
      TableName: config.tables.url,
      Item: {
        shortCode,
        longUrl,
        clickCount: 0,
        createdAt: new Date().toISOString()
      }
    })
  );
}

export async function fetchUrl(
  shortCode: string,
) {
  return await db.send(
    new GetCommand({
      TableName: config.tables.url,
      Key: {
        shortCode
      }
    })
  );
}

export async function incrementClickCount(
  shortCode: string
) {
  return db.send(
    new UpdateCommand({
      TableName: config.tables.url,
      Key: {
        shortCode,
      },
      UpdateExpression:
        'SET clickCount = if_not_exists(clickCount, :zero) + :inc, lastAccessedAt = :now',
      ExpressionAttributeValues: {
        ':zero': 0,
        ':inc': 1,
        ':now': new Date().toISOString(),
      },
    }),
  );
}

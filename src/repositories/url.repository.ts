import { PutCommand } from '@aws-sdk/lib-dynamodb';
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

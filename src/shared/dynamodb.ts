import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { config } from '../config/app.configs';

const isLocal = config.isLocal === 'true';

const client = new DynamoDBClient({
  region: config.region,
  ...(isLocal && {
    endpoint: config.endpoint,
    credentials: {
      accessKeyId: config.accessKeyId,
      secretAccessKey: config.secretAccessKey,
    },
  }),
  logger: console,
});

export const db = DynamoDBDocumentClient.from(client);

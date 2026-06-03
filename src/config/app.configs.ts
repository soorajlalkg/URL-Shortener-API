export const config = {
  isLocal: process.env.IS_LOCAL!,
  region: process.env.AWS_REGION!,
  endpoint: process.env.AWS_ENDPOINT_URL!,
  accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  tables: {
    url: process.env.URL_TABLE!,
  },
  buckets: {
    qr: process.env.QR_BUCKET!,
  },
};

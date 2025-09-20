import { RequestListener } from 'http';

import serverlessExpress from '@codegenie/serverless-express';
import { Callback, Context, Handler } from 'aws-lambda';

import { createAppInstance } from './app';

export async function bootstrap() {
  const app = await createAppInstance();
  await app.init();
  const nestApp = app.getHttpAdapter().getInstance() as RequestListener;
  return serverlessExpress({ app: nestApp });
}
let server: Handler;
export const handler: Handler = async (
  event: any,
  context: Context,
  callback: Callback,
): Promise<any> => {
  server = server ?? (await bootstrap());
  return server(event, context, callback);
};

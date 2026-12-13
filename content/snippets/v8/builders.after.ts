import {
  BuilderContext,
  BuilderOutput,
  createBuilder,
} from '@angular-devkit/architect';
import { JsonObject } from '@angular-devkit/core';

// "ng run my-app:say-hello" can now run your own code.
export default createBuilder(sayHello);

async function sayHello(
  options: JsonObject,
  context: BuilderContext
): Promise<BuilderOutput> {
  context.logger.info(`Hello ${options.name}`);
  return { success: true };
}

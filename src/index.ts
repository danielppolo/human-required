export { StatusCodes } from './status-codes.ts';
export { ReasonPhrases } from './reason-phrases.ts';
export { getReasonPhrase, getStatusCode, getStatusText } from './utils-functions.ts';
export * from './legacy.ts';

import * as legacy from './legacy.ts';
import { getStatusCode, getStatusText } from './utils-functions.ts';

export default {
  ...legacy,
  getStatusCode,
  getStatusText,
};

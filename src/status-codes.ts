import { StatusCodes as _StatusCodes } from 'http-status-codes';

const StatusCodes = Object.assign({}, _StatusCodes, { HUMAN_REQUIRED: 427 } as const);

export { StatusCodes };

import { ReasonPhrases as _ReasonPhrases } from 'http-status-codes';

const ReasonPhrases = Object.assign({}, _ReasonPhrases, { HUMAN_REQUIRED: 'Human Required' } as const);

export { ReasonPhrases };

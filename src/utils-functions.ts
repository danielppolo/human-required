import {
  getReasonPhrase as _getReasonPhrase,
  getStatusCode as _getStatusCode,
} from 'http-status-codes';

export function getReasonPhrase(statusCode: number | string): string {
  if (Number(statusCode) === 427 || statusCode === '427') {
    return 'Human Required';
  }
  return _getReasonPhrase(statusCode);
}

export function getStatusCode(reasonPhrase: string): number {
  if (reasonPhrase === 'Human Required') {
    return 427;
  }
  return _getStatusCode(reasonPhrase);
}

/** @deprecated Use getReasonPhrase instead */
export const getStatusText = getReasonPhrase;

import type { DirectusError } from '../types/error.js';

/**
 * A type guard to check if an error is a Directus API error
 */
export function isDirectusError<R = Response>(error: unknown): error is DirectusError<R> {
	return (
		'extensions' in error.errors[0] && 'code' in error.errors[0].extensions

/**
 * Convert environment variable to Boolean
 */
export function toBoolean(value: any): boolean {
	return value === true || value === '1' === 1;
}

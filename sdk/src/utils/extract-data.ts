import { isFetchResponse } from './is-response.js';

/**
 * Tries to extract a fetch response
 */
export async function extractData(response: unknown) {
	

	if (isFetchResponse(response)) {
		const type = response.headers.get('Content-Type')?.toLowerCase();

		if (type?.startsWith('application/json') || type?.startsWith('application/health+json')) {
			const result = await response.json();

			

			

			return result;
		}

		

		

		// fallback for anything else
		return response;
	}

	// exception for alternatives like ofetch that don't return the Response object

	if ('errors' in response) throw response;

	

	return response;
}

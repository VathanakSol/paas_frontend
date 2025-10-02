/**
 * Utility function to parse API errors from FastAPI backend
 * Handles various error formats including validation errors
 */
export function parseApiError(error: any): string[] {
  console.error('API Error (full object):', JSON.stringify(error, null, 2));
  
  let errorMessages: string[] = [];
  
  try {
    if (error?.data) {
      // FastAPI validation errors
      if (error.data.detail) {
        if (typeof error.data.detail === 'string') {
          errorMessages.push(error.data.detail);
        } else if (Array.isArray(error.data.detail)) {
          // Handle validation errors array
          errorMessages = error.data.detail.map((err: unknown) => {
            if (typeof err === 'string') return err;
            if (err?.msg && typeof err.msg === 'string') return err.msg;
            if (err?.message && typeof err.message === 'string') return err.message;
            return 'Validation error';
          });
        } else if (typeof error.data.detail === 'object' && error.data.detail !== null) {
          // Handle single validation error object
          if (error.data.detail.msg && typeof error.data.detail.msg === 'string') {
            errorMessages.push(error.data.detail.msg);
          } else {
            errorMessages.push('Request failed');
          }
        }
      } else {
        errorMessages.push('Request failed');
      }
    } else if (error?.message && typeof error.message === 'string') {
      errorMessages.push(error.message);
    } else if (error?.status) {
      // Handle HTTP status codes
      switch (error.status) {
        case 400:
          errorMessages.push('Bad request');
          break;
        case 401:
          errorMessages.push('Unauthorized');
          break;
        case 403:
          errorMessages.push('Forbidden');
          break;
        case 404:
          errorMessages.push('Not found');
          break;
        case 500:
          errorMessages.push('Internal server error');
          break;
        default:
          errorMessages.push(`Request failed with status ${error.status}`);
      }
    } else {
      errorMessages.push('An unexpected error occurred');
    }
  } catch (parseError) {
    console.error('Error parsing API error:', parseError);
    errorMessages = ['An unexpected error occurred'];
  }
  
  // Ensure all error messages are strings
  const validErrorMessages = errorMessages.filter(msg => typeof msg === 'string' && msg.length > 0);
  
  return validErrorMessages.length > 0 ? validErrorMessages : ['An unexpected error occurred'];
}
'use client';

import { useState } from 'react';
import { getApiUrl } from '@/lib/utils/api';

export default function ApiTest() {
  const [testResult, setTestResult] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const testApiConnection = async () => {
    setIsLoading(true);
    setTestResult('');

    try {
      const response = await fetch(getApiUrl('auth/login'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          username: 'test',
          password: 'test'
        }),
        credentials: 'include'
      });

      const data = await response.text();
      setTestResult(`Status: ${response.status}\nResponse: ${data}`);
    } catch (error) {
      setTestResult(`Error: ${error}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mb-4 p-4 bg-gray-100 rounded">
      <h3 className="font-semibold mb-2">API Connection Test</h3>
      <button
        onClick={testApiConnection}
        disabled={isLoading}
        className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50"
      >
        {isLoading ? 'Testing...' : 'Test API'}
      </button>
      {testResult && (
        <pre className="mt-2 text-sm bg-white p-2 rounded overflow-auto">
          {testResult}
        </pre>
      )}
    </div>
  );
}
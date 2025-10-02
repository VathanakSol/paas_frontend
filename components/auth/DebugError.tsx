'use client';

import { useState } from 'react';

interface DebugErrorProps {
  error: any;
}

export default function DebugError({ error }: DebugErrorProps) {
  const [showDetails, setShowDetails] = useState(false);

  if (!error) return null;

  return (
    <div className="mb-4 p-3 bg-yellow-100 border border-yellow-400 text-yellow-700 rounded">
      <div className="flex justify-between items-center">
        <p className="font-semibold">Debug Error Information</p>
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="text-sm underline"
        >
          {showDetails ? 'Hide' : 'Show'} Details
        </button>
      </div>
      
      {showDetails && (
        <div className="mt-2">
          <p className="text-sm font-mono">
            <strong>Type:</strong> {typeof error}
          </p>
          <p className="text-sm font-mono">
            <strong>Constructor:</strong> {error?.constructor?.name}
          </p>
          <pre className="text-xs bg-yellow-50 p-2 rounded mt-2 overflow-auto">
            {JSON.stringify(error, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
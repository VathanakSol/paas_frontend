'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function MessageDisplay() {
  const searchParams = useSearchParams();
  const [message, setMessage] = useState<string | null>(null);
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');

  useEffect(() => {
    const successMessage = searchParams.get('message');
    const errorMessage = searchParams.get('error');
    
    if (successMessage) {
      setMessage(successMessage);
      setMessageType('success');
    } else if (errorMessage) {
      setMessage(errorMessage);
      setMessageType('error');
    }
  }, [searchParams]);

  if (!message) return null;

  return (
    <div className={`mb-4 p-3 rounded ${
      messageType === 'success' 
        ? 'bg-green-100 border border-green-400 text-green-700'
        : 'bg-red-100 border border-red-400 text-red-700'
    }`}>
      <p>{message}</p>
    </div>
  );
}
'use client';

import Link from 'next/link';
import { useAuth } from '@/lib/hooks/useAuth';

export default function HomeContent() {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="min-h-screen">
      <div className="hero min-h-screen bg-base-200">
        <div className="hero-content text-center">
          <div className="max-w-4xl">
            <h1 className="text-5xl font-bold mb-8">Deployment Platform</h1>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Deploy your applications with ease and confidence. Scale, monitor, and manage your deployments all in one place.
            </p>

        {isAuthenticated ? (
              <div className="space-y-6">
                <div className="alert alert-success">
                  <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  <span>Welcome back, {user?.username}!</span>
                </div>
            <div className="space-x-4">
              <Link
                href="/dashboard"
                    className="btn btn-primary btn-lg"
              >
                    Go to Dashboard
              </Link>
            </div>
          </div>
        ) : (
              <div className="space-y-6">
                <p className="text-lg mb-8 bg-purple-500">
                  Get started by creating an account or signing in to your existing account
            </p>
            <div className="space-x-4">
              <Link
                href="/auth/register"
                    className="btn btn-primary btn-lg"
              >
                    Get Started
              </Link>
              <Link
                href="/auth/login"
                    className="btn btn-outline btn-primary btn-lg"
              >
                    Sign In
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
      </div>
    </div>
  );
}
import AuthGuard from '@/components/auth/AuthGuard';
import AuthFlow from '@/components/auth/AuthFlow';

export default function VerifyEmailPage() {
  return (
    <AuthGuard requireAuth={false}>
      <AuthFlow initialStep="verify-registration" />
    </AuthGuard>
  );
}
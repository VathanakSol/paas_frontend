import AuthGuard from '@/components/auth/AuthGuard';
import AuthFlow from '@/components/auth/AuthFlow';

export default function RegisterPage() {
  return (
    <AuthGuard requireAuth={false}>
      <AuthFlow initialStep="register" />
    </AuthGuard>
  );
}
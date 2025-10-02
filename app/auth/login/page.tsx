import AuthGuard from '@/components/auth/AuthGuard';
import AuthFlow from '@/components/auth/AuthFlow';

export default function LoginPage() {
  return (
    <AuthGuard requireAuth={false}>
      <AuthFlow initialStep="login" />
    </AuthGuard>
  );
}

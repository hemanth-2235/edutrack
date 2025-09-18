import { StudentLoginForm } from '@/components/student/login-form';
import Link from 'next/link';

export default function StudentLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <StudentLoginForm />
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Not a student?{' '}
          <Link
            href="/login/faculty"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Login as Faculty
          </Link>
        </p>
      </div>
    </div>
  );
}

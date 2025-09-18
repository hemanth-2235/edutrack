import { FacultyLoginForm } from '@/components/faculty/login-form';
import Link from 'next/link';

export default function FacultyLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <FacultyLoginForm />
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Not a faculty member?{' '}
          <Link
            href="/login/student"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Login as Student
          </Link>
        </p>
      </div>
    </div>
  );
}

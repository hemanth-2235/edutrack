import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Logo } from '@/components/logo';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const landingImage = PlaceHolderImages.find(img => img.id === 'landing-1');

  return (
    <main className="relative min-h-screen w-full flex items-center justify-center p-4">
      {landingImage && (
        <Image
          src={landingImage.imageUrl}
          alt={landingImage.description}
          fill
          className="object-cover -z-10"
          data-ai-hint={landingImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-background/60 backdrop-blur-sm -z-10" />

      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4">
            <Logo />
          </div>
          <CardTitle className="text-3xl font-bold font-headline">
            Welcome to EduTrack
          </CardTitle>
          <CardDescription className="text-lg pt-2">
            The modern platform for enhanced learning and attendance.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 pt-4">
          <p className="text-center text-muted-foreground">Please select your role to continue:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button asChild size="lg" className="w-full">
              <Link href="/login/student">I am a Student</Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="w-full">
              <Link href="/login/faculty">I am a Faculty</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}

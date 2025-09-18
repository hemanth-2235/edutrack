'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import { Pin, QrCode, Timer, Play, StopCircle } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';

export function QrGenerator() {
  const [qrData, setQrData] = useState<string | null>(null);
  const [pin, setPin] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(5);
  const [isActive, setIsActive] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const generateNewCode = useCallback(() => {
    const randomString = Math.random().toString(36).substring(2, 10).toUpperCase();
    setQrData(randomString);
    setTimeLeft(5);
  }, []);
  
  const generateNewPin = useCallback(() => {
    const randomPin = Math.floor(100000 + Math.random() * 900000).toString();
    setPin(randomPin);
  }, []);

  useEffect(() => {
    if (isActive) {
      generateNewCode();
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            generateNewCode();
            return 5;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      setQrData(null);
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, generateNewCode]);

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>Attendance Code Generator</CardTitle>
        <CardDescription>
          Display a dynamic QR code or generate a temporary PIN for attendance.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex items-center justify-center">
        <div className="w-full max-w-[250px] aspect-square flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-4 relative">
          {isActive && qrData ? (
            <>
              <Image
                src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${qrData}&qzone=1&margin=0`}
                width={250}
                height={250}
                alt="Dynamic QR Code"
                className="rounded-md"
                unoptimized
              />
              <div className="absolute bottom-2 right-2 bg-background/80 px-2 py-1 rounded-md text-sm font-semibold flex items-center gap-1">
                <Timer className="h-4 w-4" />
                <span>{timeLeft}s</span>
              </div>
            </>
          ) : pin ? (
             <div className="text-center">
                <p className="text-sm text-muted-foreground">Temporary PIN</p>
                <p className="text-6xl font-bold tracking-widest">{pin}</p>
             </div>
          ) : (
             <div className="text-center text-muted-foreground">
                <QrCode className="h-16 w-16 mx-auto mb-2" />
                <p>Start display to generate QR code</p>
             </div>
          )
          }
        </div>
      </CardContent>
      <CardFooter className="grid grid-cols-2 gap-2">
        {isActive ? (
          <Button variant="destructive" onClick={() => setIsActive(false)}>
            <StopCircle className="mr-2 h-4 w-4" /> Stop Display
          </Button>
        ) : (
          <Button onClick={() => { setIsActive(true); setPin(null); }}>
            <Play className="mr-2 h-4 w-4" /> Display QR
          </Button>
        )}
        <Button variant="outline" onClick={() => { setIsActive(false); generateNewPin(); }}>
          <Pin className="mr-2 h-4 w-4" /> Generate PIN
        </Button>
      </CardFooter>
    </Card>
  );
}

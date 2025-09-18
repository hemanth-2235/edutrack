import { DashboardHeader } from '@/components/dashboard-header';
import { LearningSuggestions } from '@/components/student/learning-suggestions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Camera, Trophy, BookMarked, Pin } from 'lucide-react';

const rewards = [
  { title: "Quiz Master", description: "Complete 10 quizzes", achieved: true },
  { title: "Perfect Score", description: "Get 100% on a quiz", achieved: true },
  { title: "Learning Streak", description: "Login for 7 consecutive days", achieved: false },
  { title: "Topic Explorer", description: "Explore 5 different subjects", achieved: true },
];

export default function StudentDashboard() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <DashboardHeader
        userType="Student"
        userName="Alex Doe"
        userEmail="alex.doe@student.edu"
      />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Tabs defaultValue="attendance" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="attendance">Attendance</TabsTrigger>
            <TabsTrigger value="progress">Progress &amp; Rewards</TabsTrigger>
            <TabsTrigger value="learn">Learn</TabsTrigger>
          </TabsList>
          
          <TabsContent value="attendance" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Mark Your Attendance</CardTitle>
                <CardDescription>
                  You can either scan the QR code displayed by your faculty or enter the temporary PIN.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid md:grid-cols-2 gap-8">
                <div className="flex flex-col items-center justify-center gap-4 p-6 border rounded-lg">
                  <Camera className="h-16 w-16 text-primary"/>
                  <h3 className="text-lg font-semibold">Scan QR Code</h3>
                  <p className="text-sm text-muted-foreground text-center">Open your device camera to scan the code.</p>
                  <Button className="w-full max-w-xs">Scan QR</Button>
                </div>
                <div className="flex flex-col items-center justify-center gap-4 p-6 border rounded-lg">
                   <Pin className="h-16 w-16 text-primary"/>
                   <h3 className="text-lg font-semibold">Enter PIN</h3>
                   <p className="text-sm text-muted-foreground text-center">Enter the 6-digit PIN provided by your faculty.</p>
                   <div className="flex w-full max-w-xs items-center space-x-2">
                    <Input type="text" placeholder="e.g. 123456" maxLength={6} />
                    <Button type="submit">Submit</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="progress" className="mt-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Your Progress</CardTitle>
                  <CardDescription>Overview of your learning journey.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium">Data Structures</span>
                      <span className="text-sm font-medium text-primary">85%</span>
                    </div>
                    <Progress value={85} />
                  </div>
                   <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium">Algorithms</span>
                      <span className="text-sm font-medium text-primary">72%</span>
                    </div>
                    <Progress value={72} />
                  </div>
                   <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium">Database Management</span>
                      <span className="text-sm font-medium text-primary">91%</span>
                    </div>
                    <Progress value={91} />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Rewards &amp; Achievements</CardTitle>
                  <CardDescription>Milestones you've reached.</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4">
                    {rewards.map((reward, index) => (
                      <li key={index} className="flex items-center gap-4">
                        <Trophy className={`h-8 w-8 ${reward.achieved ? 'text-yellow-500' : 'text-muted-foreground'}`} />
                        <div>
                          <p className="font-semibold">{reward.title}</p>
                          <p className="text-sm text-muted-foreground">{reward.description}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          <TabsContent value="learn" className="mt-4">
             <LearningSuggestions />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

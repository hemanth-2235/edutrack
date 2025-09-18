import { DashboardHeader } from '@/components/dashboard-header';
import { QrGenerator } from '@/components/faculty/qr-generator';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Users } from 'lucide-react';

const attendanceData = [
  {
    rollNumber: '21CS001',
    name: 'Alice Johnson',
    time: '09:00:03 AM',
  },
  {
    rollNumber: '21CS015',
    name: 'Bob Williams',
    time: '09:00:08 AM',
  },
  {
    rollNumber: '21EE032',
    name: 'Charlie Brown',
    time: '09:00:12 AM',
  },
  {
    rollNumber: '21ME045',
    name: 'Diana Miller',
    time: '09:01:05 AM',
  },
];

export default function FacultyDashboard() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <DashboardHeader
        userType="Faculty"
        userName="Dr. Evelyn Reed"
        userEmail="e.reed@university.edu"
      />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <div className="lg:col-span-3">
             <QrGenerator />
          </div>
          <Card className="lg:col-span-4">
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="grid gap-2">
                <CardTitle>Real-Time Attendance</CardTitle>
                <CardDescription>
                  Students who have marked their attendance for the current session.
                </CardDescription>
              </div>
              <Badge variant="outline" className="text-lg">
                <Users className="mr-2 h-5 w-5" />
                {attendanceData.length} / 60
              </Badge>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Roll Number</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead className="text-right">Time</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {attendanceData.map((student) => (
                    <TableRow key={student.rollNumber}>
                      <TableCell className="font-medium">{student.rollNumber}</TableCell>
                      <TableCell>{student.name}</TableCell>
                      <TableCell className="text-right">{student.time}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

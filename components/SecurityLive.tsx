import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Scan, Shield, Clock, Users, BarChart3 } from "lucide-react";
import { StudentDetailsModal } from "./StudentDetailsModal";

// Define the Student type
interface Student {
  id: string;
  name: string;
  course: string;
  batch: string;
  status: "Allowed" | "Rejected";
  profileImage?: string;
}

// Mock student data
const mockStudents: Student[] = [
  {
    id: "WU2024001",
    name: "Rahul Sharma",
    course: "Computer Science Engineering",
    batch: "2024-2028",
    status: "Allowed",
    profileImage: undefined
  },
  {
    id: "WU2024002", 
    name: "Priya Patel",
    course: "Business Administration",
    batch: "2023-2027",
    status: "Allowed",
    profileImage: undefined
  },
  {
    id: "WU2024003",
    name: "Arjun Reddy",
    course: "Mechanical Engineering", 
    batch: "2022-2026",
    status: "Rejected",
    profileImage: undefined
  },
  {
    id: "WU2024004",
    name: "Sneha Agarwal",
    course: "Information Technology",
    batch: "2024-2028", 
    status: "Allowed",
    profileImage: undefined
  },
  {
    id: "WU2024005",
    name: "Vikram Singh",
    course: "Civil Engineering",
    batch: "2023-2027",
    status: "Rejected",
    profileImage: undefined
  }
];

interface SecurityLiveProps {
  onNavigateToAnalytics: () => void;
}

export function SecurityLive({ onNavigateToAnalytics }: SecurityLiveProps) {
  const [scannedId, setScannedId] = useState("");
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isScanning, setIsScanning] = useState(false);

  const handleScan = () => {
    if (!scannedId.trim()) return;
    
    setIsScanning(true);
    
    // Simulate scanning delay
    setTimeout(() => {
      const student = mockStudents.find(s => s.id.toLowerCase() === scannedId.toLowerCase());
      
      if (student) {
        console.log("Student found:", student);
        setSelectedStudent(student);
        setIsModalOpen(true);
        console.log("Modal should be open now");
      } else {
        // Show error for unknown ID
        alert("Student ID not found in the system");
      }
      
      setIsScanning(false);
      setScannedId("");
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleScan();
    }
  };

  const getCurrentTime = () => {
    return new Date().toLocaleString();
  };

  const allowedCount = mockStudents.filter(s => s.status === "Allowed").length;
  const rejectedCount = mockStudents.filter(s => s.status === "Rejected").length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-accent/20">
      {/* Header */}
      <header className="bg-primary text-primary-foreground p-6 shadow-lg">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Shield className="w-8 h-8" />
            <div>
              <h1 className="text-3xl font-bold">Woxsen University</h1>
              <p className="text-primary-foreground/80">Security Live Dashboard</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onNavigateToAnalytics}
              className="text-primary-foreground hover:bg-primary-foreground/10"
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              View Analytics
            </Button>
            <div className="text-right">
              <p className="text-sm text-primary-foreground/80">Current Time</p>
              <p className="text-lg font-semibold">{getCurrentTime()}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto p-6 space-y-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Students</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockStudents.length}</div>
              <p className="text-xs text-muted-foreground">In database</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Allowed Today</CardTitle>
              <div className="w-4 h-4 bg-green-500 rounded-full"></div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{allowedCount}</div>
              <p className="text-xs text-muted-foreground">Access granted</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rejected Today</CardTitle>
              <div className="w-4 h-4 bg-red-500 rounded-full"></div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{rejectedCount}</div>
              <p className="text-xs text-muted-foreground">Access denied</p>
            </CardContent>
          </Card>
        </div>

        {/* Scanning Interface */}
        <Card className="mx-auto max-w-2xl">
          <CardHeader>
            <CardTitle className="text-center flex items-center justify-center space-x-2">
              <Scan className="w-6 h-6 text-primary" />
              <span>Scan Student ID</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <p className="text-center text-muted-foreground">
                Enter or scan a student ID to verify access
              </p>
              
              <div className="flex space-x-2">
                <Input 
                  placeholder="Enter Student ID (e.g., WU2024001)"
                  value={scannedId}
                  onChange={(e) => setScannedId(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="text-lg p-3"
                  disabled={isScanning}
                />
                <Button 
                  onClick={handleScan}
                  disabled={!scannedId.trim() || isScanning}
                  className="px-8"
                >
                  {isScanning ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"></div>
                      <span>Scanning...</span>
                    </div>
                  ) : (
                    <>
                      <Scan className="w-4 h-4 mr-2" />
                      Scan
                    </>
                  )}
                </Button>
              </div>

              <p className="text-sm text-center text-muted-foreground">
                Try these sample IDs: WU2024001, WU2024002, WU2024003, WU2024004, WU2024005
              </p>

              {/* Debug button - remove this later */}
              <div className="text-center">
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setSelectedStudent(mockStudents[0]);
                    setIsModalOpen(true);
                  }}
                  className="text-xs"
                >
                  Test Modal (Debug)
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Recent Activity</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockStudents.slice(0, 3).map((student, index) => (
                <div key={student.id} className="flex items-center justify-between p-3 bg-accent/30 rounded-lg">
                  <div>
                    <p className="font-medium">{student.name}</p>
                    <p className="text-sm text-muted-foreground">ID: {student.id}</p>
                  </div>
                  <div className="text-right">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      student.status === "Allowed" 
                        ? "bg-green-100 text-green-800" 
                        : "bg-red-100 text-red-800"
                    }`}>
                      {student.status}
                    </span>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(Date.now() - index * 300000).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Student Details Modal */}
      <StudentDetailsModal 
        student={selectedStudent}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
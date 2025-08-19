import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from "recharts";
import { 
  ArrowLeft, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  ShieldCheck, 
  ShieldX, 
  Clock,
  Building,
  Download,
  Filter,
  AlertTriangle,
  Activity
} from "lucide-react";

// Mock data for analytics
const schools = [
  "Engineering", "Business", "Arts & Sciences", "Medicine", "Law", "Architecture"
];

const timeRangeData = [
  { time: "06:00", entries: 45, denials: 3 },
  { time: "07:00", entries: 120, denials: 8 },
  { time: "08:00", entries: 280, denials: 15 },
  { time: "09:00", entries: 450, denials: 22 },
  { time: "10:00", entries: 320, denials: 12 },
  { time: "11:00", entries: 280, denials: 8 },
  { time: "12:00", entries: 380, denials: 18 },
  { time: "13:00", entries: 420, denials: 25 },
  { time: "14:00", entries: 350, denials: 14 },
  { time: "15:00", entries: 290, denials: 11 },
  { time: "16:00", entries: 220, denials: 9 },
  { time: "17:00", entries: 180, denials: 7 }
];

const schoolActivityData = [
  { school: "Engineering", entries: 450, denials: 25 },
  { school: "Business", entries: 320, denials: 18 },
  { school: "Arts & Sciences", entries: 280, denials: 12 },
  { school: "Medicine", entries: 180, denials: 8 },
  { school: "Law", entries: 120, denials: 6 },
  { school: "Architecture", entries: 90, denials: 4 }
];

const schoolMetrics = [
  {
    school: "Engineering",
    entries: 450,
    denials: 25,
    activeUsers: 1250,
    popularGate: "Main Gate A",
    trend: [20, 35, 42, 38, 45, 48, 52, 45]
  },
  {
    school: "Business", 
    entries: 320,
    denials: 18,
    activeUsers: 890,
    popularGate: "South Gate B",
    trend: [15, 22, 28, 32, 30, 35, 32, 28]
  },
  {
    school: "Arts & Sciences",
    entries: 280,
    denials: 12,
    activeUsers: 720,
    popularGate: "East Gate C",
    trend: [12, 18, 25, 28, 26, 30, 28, 24]
  },
  {
    school: "Medicine",
    entries: 180,
    denials: 8,
    activeUsers: 450,
    popularGate: "Medical Gate",
    trend: [8, 12, 15, 18, 16, 20, 18, 16]
  },
  {
    school: "Law",
    entries: 120,
    denials: 6,
    activeUsers: 320,
    popularGate: "Main Gate A",
    trend: [6, 9, 12, 14, 12, 15, 12, 10]
  },
  {
    school: "Architecture",
    entries: 90,
    denials: 4,
    activeUsers: 240,
    popularGate: "Design Block",
    trend: [4, 6, 8, 9, 8, 10, 9, 8]
  }
];

const pieChartData = [
  { name: "Allowed", value: 1440, color: "var(--status-allowed)" },
  { name: "Denied", value: 73, color: "var(--status-rejected)" }
];

const incidentsData = [
  {
    time: "14:23",
    id: "WU2024156",
    school: "Engineering",
    gate: "Main Gate A",
    status: "Rejected",
    notes: "Expired ID card"
  },
  {
    time: "14:15",
    id: "WU2024203",
    school: "Business", 
    gate: "South Gate B",
    status: "Alert",
    notes: "Multiple failed attempts"
  },
  {
    time: "14:08",
    id: "WU2024089",
    school: "Medicine",
    gate: "Medical Gate",
    status: "Rejected",
    notes: "Unauthorized access attempt"
  },
  {
    time: "13:56",
    id: "WU2024134",
    school: "Arts & Sciences",
    gate: "East Gate C",
    status: "Alert",
    notes: "Suspicious behavior detected"
  },
  {
    time: "13:42",
    id: "WU2024178",
    school: "Law",
    gate: "Main Gate A", 
    status: "Rejected",
    notes: "Invalid student status"
  }
];

interface AnalyticsDashboardProps {
  onBackToSecurity: () => void;
}

export function AnalyticsDashboard({ onBackToSecurity }: AnalyticsDashboardProps) {
  const [timeRange, setTimeRange] = useState("today");
  const [selectedSchool, setSelectedSchool] = useState("all");

  const getCurrentTime = () => {
    return new Date().toLocaleString();
  };

  // Calculate KPIs
  const totalEntries = timeRangeData.reduce((sum, item) => sum + item.entries, 0);
  const totalDenials = timeRangeData.reduce((sum, item) => sum + item.denials, 0);
  const averageOccupancy = Math.round(schoolMetrics.reduce((sum, school) => sum + school.activeUsers, 0) / schoolMetrics.length);
  const peakEntry = timeRangeData.reduce((peak, current) => 
    current.entries > peak.entries ? current : peak
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-accent/20">
      {/* Header */}
      <header className="bg-primary text-primary-foreground p-6 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={onBackToSecurity}
                className="text-primary-foreground hover:bg-primary-foreground/10"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Security Live
              </Button>
              <div className="h-6 w-px bg-primary-foreground/30"></div>
              <div className="flex items-center space-x-3">
                <Activity className="w-8 h-8" />
                <div>
                  <h1 className="text-3xl font-bold">Real-Time Analytics</h1>
                  <p className="text-primary-foreground/80">Advanced Security Monitoring Dashboard</p>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-primary-foreground/80">Current Time</p>
              <p className="text-lg font-semibold">{getCurrentTime()}</p>
            </div>
          </div>

          {/* Top Controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground w-40">
                  <Clock className="w-4 h-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedSchool} onValueChange={setSelectedSchool}>
                <SelectTrigger className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground w-48">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="All Schools" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Schools</SelectItem>
                  {schools.map(school => (
                    <SelectItem key={school} value={school.toLowerCase()}>{school}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" className="text-primary-foreground hover:bg-primary-foreground/10">
                <Download className="w-4 h-4 mr-2" />
                Export PDF
              </Button>
              <Button variant="ghost" size="sm" className="text-primary-foreground hover:bg-primary-foreground/10">
                <Download className="w-4 h-4 mr-2" />
                Export Excel
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-6 space-y-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Entries Today</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalEntries.toLocaleString()}</div>
              <div className="flex items-center text-xs text-green-600">
                <TrendingUp className="w-3 h-3 mr-1" />
                +12% from yesterday
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Denied Attempts</CardTitle>
              <ShieldX className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{totalDenials}</div>
              <div className="flex items-center text-xs text-red-600">
                <TrendingDown className="w-3 h-3 mr-1" />
                -3% from yesterday
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Occupancy</CardTitle>
              <Building className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{averageOccupancy.toLocaleString()}</div>
              <div className="flex items-center text-xs text-muted-foreground">
                Across all schools
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Peak Entry Time</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{peakEntry.time}</div>
              <div className="flex items-center text-xs text-muted-foreground">
                {peakEntry.entries} entries
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Entries vs Denials Trend */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Entries vs Denials Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={timeRangeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Area 
                    type="monotone" 
                    dataKey="entries" 
                    stackId="1"
                    stroke="var(--status-allowed)" 
                    fill="var(--status-allowed)" 
                    fillOpacity={0.3}
                    name="Entries"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="denials" 
                    stackId="2"
                    stroke="var(--status-rejected)" 
                    fill="var(--status-rejected)" 
                    fillOpacity={0.3}
                    name="Denials"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Allowed vs Denied Pie Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Access Control Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    innerRadius={40}
                    dataKey="value"
                  >
                    {pieChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Allowed</span>
                  </div>
                  <span className="text-sm font-medium">{((pieChartData[0].value / (pieChartData[0].value + pieChartData[1].value)) * 100).toFixed(1)}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-sm">Denied</span>
                  </div>
                  <span className="text-sm font-medium">{((pieChartData[1].value / (pieChartData[0].value + pieChartData[1].value)) * 100).toFixed(1)}%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* School Activity Bar Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Activity by School/Department</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={schoolActivityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="school" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="entries" fill="var(--status-allowed)" name="Entries" />
                <Bar dataKey="denials" fill="var(--status-rejected)" name="Denials" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* School-specific Panels */}
        <div>
          <h2 className="text-2xl font-bold mb-6">School-Level Metrics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {schoolMetrics.map((school) => (
              <Card key={school.school}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{school.school}</span>
                    <Building className="w-5 h-5 text-muted-foreground" />
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Entries</p>
                      <p className="text-2xl font-bold text-green-600">{school.entries}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Denials</p>
                      <p className="text-2xl font-bold text-red-600">{school.denials}</p>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm text-muted-foreground">Active Users on Campus</p>
                    <p className="font-semibold">{school.activeUsers.toLocaleString()}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-muted-foreground">Most Used Gate</p>
                    <p className="font-semibold">{school.popularGate}</p>
                  </div>
                  
                  {/* Mini Sparkline */}
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Trend (Last 8 Hours)</p>
                    <ResponsiveContainer width="100%" height={60}>
                      <LineChart data={school.trend.map((value, index) => ({ value, hour: index }))}>
                        <Line 
                          type="monotone" 
                          dataKey="value" 
                          stroke="var(--primary)" 
                          strokeWidth={2} 
                          dot={false}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Incidents/Alerts Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-orange-500" />
              <span>Live Incidents & Alerts</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Time</TableHead>
                  <TableHead>Student ID</TableHead>
                  <TableHead>School</TableHead>
                  <TableHead>Gate</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Notes</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {incidentsData.map((incident, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-mono">{incident.time}</TableCell>
                    <TableCell className="font-mono">{incident.id}</TableCell>
                    <TableCell>{incident.school}</TableCell>
                    <TableCell>{incident.gate}</TableCell>
                    <TableCell>
                      <Badge 
                        variant="outline" 
                        className={
                          incident.status === "Rejected" 
                            ? "bg-red-100 text-red-800 border-red-200"
                            : "bg-orange-100 text-orange-800 border-orange-200"
                        }
                      >
                        {incident.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{incident.notes}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
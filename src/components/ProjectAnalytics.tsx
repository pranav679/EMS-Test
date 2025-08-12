import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { Badge } from "./ui/badge"
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from "recharts"
import { 
  ArrowLeft,
  BarChart3,
  TrendingUp,
  Calendar,
  Filter,
  Download,
  RefreshCw
} from "lucide-react"

const mockProjects = [
  { id: "1", loaNumber: "LOA-2024-001", title: "Water Treatment Plant Upgrade", status: "in-progress" },
  { id: "2", loaNumber: "LOA-2024-002", title: "Solar Panel Installation", status: "planning" },
  { id: "3", loaNumber: "LOA-2024-003", title: "Waste Management System", status: "review" },
  { id: "4", loaNumber: "LOA-2023-045", title: "Air Quality Monitoring Setup", status: "completed" }
]

const mockConsolidatedReports = [
  { id: "CR-001", title: "Q1 Environmental Summary", createdDate: "2024-03-31" },
  { id: "CR-002", title: "Water Projects Analysis", createdDate: "2024-06-15" },
  { id: "CR-003", title: "Energy Efficiency Report", createdDate: "2024-07-01" }
]

const environmentalData = [
  { month: "Jan", energyConsumption: 1200, co2Emissions: 45, waterUsage: 800, wasteGenerated: 120 },
  { month: "Feb", energyConsumption: 1100, co2Emissions: 42, waterUsage: 750, wasteGenerated: 110 },
  { month: "Mar", energyConsumption: 1300, co2Emissions: 48, waterUsage: 820, wasteGenerated: 130 },
  { month: "Apr", energyConsumption: 1250, co2Emissions: 46, waterUsage: 780, wasteGenerated: 125 },
  { month: "May", energyConsumption: 1180, co2Emissions: 44, waterUsage: 760, wasteGenerated: 115 },
  { month: "Jun", energyConsumption: 1320, co2Emissions: 49, waterUsage: 840, wasteGenerated: 135 }
]

const projectStatusData = [
  { name: "Completed", value: 25, color: "#10B981" },
  { name: "In Progress", value: 45, color: "#3B82F6" },
  { name: "Planning", value: 20, color: "#F59E0B" },
  { name: "Review", value: 10, color: "#8B5CF6" }
]

const budgetData = [
  { project: "Water Treatment", budget: 2500000, spent: 1625000 },
  { project: "Solar Installation", budget: 1800000, spent: 450000 },
  { project: "Waste Management", budget: 950000, spent: 902500 },
  { project: "Air Quality", budget: 750000, spent: 750000 }
]

interface ProjectAnalyticsProps {
  onNavigateBack: () => void
}

export function ProjectAnalytics({ onNavigateBack }: ProjectAnalyticsProps) {
  const [selectedProject, setSelectedProject] = useState("all")
  const [selectedReport, setSelectedReport] = useState("all")
  const [timeframe, setTimeframe] = useState("monthly")
  const [selectedMetric, setSelectedMetric] = useState("all")

  const metrics = [
    { value: "all", label: "All Metrics" },
    { value: "energyConsumption", label: "Energy Consumption" },
    { value: "co2Emissions", label: "CO2 Emissions" },
    { value: "waterUsage", label: "Water Usage" },
    { value: "wasteGenerated", label: "Waste Generated" }
  ]

  const getFilteredData = () => {
    if (selectedMetric === "all") return environmentalData
    
    return environmentalData.map(item => ({
      month: item.month,
      [selectedMetric]: item[selectedMetric as keyof typeof item]
    }))
  }

  const handleRefresh = () => {
    // Simulate data refresh
    setTimeout(() => {
      toast.success("Analytics data refreshed")
    }, 1000)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={onNavigateBack}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Project Reports & Analytics</h1>
            <p className="text-muted-foreground">Dynamic analytics and visualization for environmental projects</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={handleRefresh}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Data
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Filter className="mr-2 h-5 w-5" />
            Dynamic Analytics Filters
          </CardTitle>
          <CardDescription>Select projects and reports for real-time visualization</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Project Selection</label>
              <Select value={selectedProject} onValueChange={setSelectedProject}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose project" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Projects</SelectItem>
                  {mockProjects.map(project => (
                    <SelectItem key={project.id} value={project.id}>
                      {project.loaNumber} - {project.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Consolidated Reports</label>
              <Select value={selectedReport} onValueChange={setSelectedReport}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose report" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Reports</SelectItem>
                  {mockConsolidatedReports.map(report => (
                    <SelectItem key={report.id} value={report.id}>
                      {report.id} - {report.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Timeframe Filter</label>
              <Select value={timeframe} onValueChange={setTimeframe}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monthly">Monthly View</SelectItem>
                  <SelectItem value="quarterly">Quarterly View</SelectItem>
                  <SelectItem value="yearly">Yearly View</SelectItem>
                  <SelectItem value="custom">Custom Range</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Metric Focus</label>
              <Select value={selectedMetric} onValueChange={setSelectedMetric}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {metrics.map(metric => (
                    <SelectItem key={metric.value} value={metric.value}>
                      {metric.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Real-Time Insights */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Environmental Metrics Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="mr-2 h-5 w-5" />
              Environmental Metrics Trend
            </CardTitle>
            <CardDescription>
              {selectedMetric === "all" ? "All environmental parameters" : metrics.find(m => m.value === selectedMetric)?.label} - {timeframe} view
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={getFilteredData()}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                {selectedMetric === "all" ? (
                  <>
                    <Line type="monotone" dataKey="energyConsumption" stroke="#3B82F6" strokeWidth={2} />
                    <Line type="monotone" dataKey="co2Emissions" stroke="#EF4444" strokeWidth={2} />
                    <Line type="monotone" dataKey="waterUsage" stroke="#10B981" strokeWidth={2} />
                    <Line type="monotone" dataKey="wasteGenerated" stroke="#F59E0B" strokeWidth={2} />
                  </>
                ) : (
                  <Line type="monotone" dataKey={selectedMetric} stroke="#3B82F6" strokeWidth={2} />
                )}
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Project Status Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="mr-2 h-5 w-5" />
              Project Status Distribution
            </CardTitle>
            <CardDescription>Current project portfolio breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={projectStatusData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {projectStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Budget Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <BarChart3 className="mr-2 h-5 w-5" />
            Budget vs Spending Analysis
          </CardTitle>
          <CardDescription>Project budget allocation and utilization</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={budgetData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="project" />
              <YAxis />
              <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, ""]} />
              <Bar dataKey="budget" fill="#E5E7EB" name="Budget Allocated" />
              <Bar dataKey="spent" fill="#3B82F6" name="Amount Spent" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Quick Insights */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Energy Efficiency</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">92.5%</div>
            <p className="text-xs text-muted-foreground">
              +5.2% from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">CO2 Reduction</CardTitle>
            <TrendingUp className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">18.3%</div>
            <p className="text-xs text-muted-foreground">
              Compared to baseline
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Budget Utilization</CardTitle>
            <BarChart3 className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">78.4%</div>
            <p className="text-xs text-muted-foreground">
              Of allocated budget
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Project Timeline</CardTitle>
            <Calendar className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">85.7%</div>
            <p className="text-xs text-muted-foreground">
              On-time completion rate
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Report Generation */}
      <Card className="border-blue-200 bg-blue-50/50">
        <CardContent className="pt-6">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <BarChart3 className="h-4 w-4 text-blue-600" />
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-blue-900">Real-Time Analytics</h4>
              <p className="text-sm text-blue-700 mt-1">
                Analytics update automatically based on your project and report selections. 
                Use the filters above to focus on specific data sets for detailed insights.
              </p>
              <div className="flex items-center space-x-2 mt-3">
                <Badge className="bg-blue-100 text-blue-800">
                  Project: {selectedProject === "all" ? "All Projects" : mockProjects.find(p => p.id === selectedProject)?.loaNumber}
                </Badge>
                <Badge className="bg-green-100 text-green-800">
                  Timeframe: {timeframe}
                </Badge>
                <Badge className="bg-purple-100 text-purple-800">
                  Metric: {metrics.find(m => m.value === selectedMetric)?.label}
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
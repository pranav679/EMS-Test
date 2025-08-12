import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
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
  BarChart3,
  LineChart as LineChartIcon,
  PieChart as PieChartIcon,
  TrendingUp,
  Droplets,
  Thermometer,
  Activity,
  Target
} from "lucide-react"

interface Report {
  id: string
  title: string
  segment: string
  status: string
  category: string
  department: string
  createdBy: string
  createdDate: string
  compliance: number
  description: string
  reportType: string
}

interface AnalyticsConfigurationProps {
  reports: Report[]
}

// Mock data for different report types
const mockAnalyticsData = {
  "REG-001": {
    keyMetrics: [
      { label: "Avg pH Level", value: "7.18", unit: "", icon: <Droplets className="h-4 w-4" />, color: "text-blue-600" },
      { label: "Avg DO (mg/L)", value: "8.83", unit: "mg/L", icon: <Activity className="h-4 w-4" />, color: "text-green-600" },
      { label: "Avg Temperature", value: "26.5°C", unit: "", icon: <Thermometer className="h-4 w-4" />, color: "text-red-600" },
      { label: "Avg Turbidity (NTU)", value: "3.13", unit: "NTU", icon: <Target className="h-4 w-4" />, color: "text-purple-600" },
      { label: "Compliance Rate", value: "88%", unit: "", icon: <TrendingUp className="h-4 w-4" />, color: "text-green-600" }
    ],
    trendsData: [
      { month: "Jan", pH: 7.2, DO: 8.5, Temperature: 24.5, Turbidity: 3.2 },
      { month: "Feb", pH: 7.1, DO: 8.7, Temperature: 25.1, Turbidity: 3.0 },
      { month: "Mar", pH: 7.3, DO: 8.9, Temperature: 26.2, Turbidity: 3.1 },
      { month: "Apr", pH: 7.0, DO: 9.1, Temperature: 27.0, Turbidity: 2.9 },
      { month: "May", pH: 7.2, DO: 8.8, Temperature: 28.1, Turbidity: 3.4 },
      { month: "Jun", pH: 7.1, DO: 8.6, Temperature: 26.8, Turbidity: 3.2 }
    ],
    complianceData: [
      { name: "pH Levels", value: 92, color: "#3B82F6" },
      { name: "Dissolved Oxygen", value: 88, color: "#10B981" },
      { name: "Temperature", value: 85, color: "#F59E0B" },
      { name: "Turbidity", value: 87, color: "#8B5CF6" }
    ]
  },
  "REG-002": {
    keyMetrics: [
      { label: "Avg AQI", value: "45", unit: "", icon: <Activity className="h-4 w-4" />, color: "text-green-600" },
      { label: "PM2.5 (μg/m³)", value: "28.5", unit: "μg/m³", icon: <Target className="h-4 w-4" />, color: "text-blue-600" },
      { label: "PM10 (μg/m³)", value: "42.1", unit: "μg/m³", icon: <Target className="h-4 w-4" />, color: "text-yellow-600" },
      { label: "NO2 (ppb)", value: "22.8", unit: "ppb", icon: <Activity className="h-4 w-4" />, color: "text-red-600" },
      { label: "Compliance Rate", value: "92%", unit: "", icon: <TrendingUp className="h-4 w-4" />, color: "text-green-600" }
    ],
    trendsData: [
      { month: "Jan", AQI: 52, PM25: 32, PM10: 45, NO2: 25 },
      { month: "Feb", AQI: 48, PM25: 30, PM10: 42, NO2: 23 },
      { month: "Mar", AQI: 43, PM25: 28, PM10: 40, NO2: 22 },
      { month: "Apr", AQI: 41, PM25: 26, PM10: 38, NO2: 21 },
      { month: "May", AQI: 44, PM25: 29, PM10: 43, NO2: 24 },
      { month: "Jun", AQI: 47, PM25: 31, PM10: 44, NO2: 23 }
    ],
    complianceData: [
      { name: "AQI", value: 95, color: "#10B981" },
      { name: "PM2.5", value: 88, color: "#3B82F6" },
      { name: "PM10", value: 90, color: "#F59E0B" },
      { name: "NO2", value: 94, color: "#8B5CF6" }
    ]
  },
  "REG-003": {
    keyMetrics: [
      { label: "Total Waste (kg)", value: "1,245", unit: "kg", icon: <Activity className="h-4 w-4" />, color: "text-red-600" },
      { label: "Recycled (%)", value: "68%", unit: "", icon: <TrendingUp className="h-4 w-4" />, color: "text-green-600" },
      { label: "Hazardous Waste", value: "125", unit: "kg", icon: <Target className="h-4 w-4" />, color: "text-orange-600" },
      { label: "Disposal Cost", value: "$2,840", unit: "", icon: <Activity className="h-4 w-4" />, color: "text-purple-600" },
      { label: "Compliance Rate", value: "88%", unit: "", icon: <TrendingUp className="h-4 w-4" />, color: "text-green-600" }
    ],
    trendsData: [
      { month: "Jan", totalWaste: 1180, recycled: 65, hazardous: 110, cost: 2650 },
      { month: "Feb", totalWaste: 1220, recycled: 67, hazardous: 115, cost: 2720 },
      { month: "Mar", totalWaste: 1280, recycled: 70, hazardous: 128, cost: 2890 },
      { month: "Apr", totalWaste: 1260, recycled: 68, hazardous: 122, cost: 2840 },
      { month: "May", totalWaste: 1240, recycled: 69, hazardous: 120, cost: 2780 },
      { month: "Jun", totalWaste: 1245, recycled: 68, hazardous: 125, cost: 2840 }
    ],
    complianceData: [
      { name: "General Waste", value: 90, color: "#10B981" },
      { name: "Recyclables", value: 85, color: "#3B82F6" },
      { name: "Hazardous Waste", value: 88, color: "#F59E0B" },
      { name: "Disposal Methods", value: 92, color: "#8B5CF6" }
    ]
  }
}

export function AnalyticsConfiguration({ reports }: AnalyticsConfigurationProps) {
  const [selectedReportId, setSelectedReportId] = useState("")
  const [reportName, setReportName] = useState("")
  const [reportDescription, setReportDescription] = useState("")

  const handleReportSelection = (reportId: string) => {
    setSelectedReportId(reportId)
    const selectedReport = reports.find(r => r.id === reportId)
    
    if (selectedReport) {
      setReportName(selectedReport.title)
      setReportDescription(selectedReport.description)
    } else {
      setReportName("")
      setReportDescription("")
    }
  }

  const selectedReport = reports.find(r => r.id === selectedReportId)
  const analyticsData = selectedReportId ? mockAnalyticsData[selectedReportId as keyof typeof mockAnalyticsData] : null

  return (
    <div className="space-y-6">
      {/* Analytics Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <BarChart3 className="mr-2 h-5 w-5" />
            Analytics Configuration
          </CardTitle>
          <CardDescription>
            Select a report to view analytics and visualizations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Report ID</Label>
              <Select value={selectedReportId} onValueChange={handleReportSelection}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Report ID" />
                </SelectTrigger>
                <SelectContent>
                  {reports.map(report => (
                    <SelectItem key={report.id} value={report.id}>
                      {report.id} - {report.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Report Name</Label>
              <Input
                value={reportName}
                onChange={(e) => setReportName(e.target.value)}
                placeholder="Auto-populated based on Report ID"
                className="bg-muted"
                readOnly
              />
            </div>
            
            <div className="space-y-2">
              <Label>Report Description</Label>
              <Input
                value={reportDescription}
                onChange={(e) => setReportDescription(e.target.value)}
                placeholder="Auto-populated based on Report ID"
                className="bg-muted"
                readOnly
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Analytics Dashboard */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <BarChart3 className="mr-2 h-5 w-5" />
            Analytics Dashboard
          </CardTitle>
          <CardDescription>
            {selectedReport ? `Analytics for ${selectedReport.title}` : "Select a Report ID to view analytics and visualizations"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!selectedReport ? (
            <div className="text-center py-12 text-muted-foreground">
              <BarChart3 className="mx-auto h-12 w-12 mb-4 opacity-50" />
              <p>Select a Report ID to view analytics and visualizations</p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Key Metrics */}
              {analyticsData && (
                <div className="grid gap-4 md:grid-cols-5">
                  {analyticsData.keyMetrics.map((metric, index) => (
                    <Card key={index}>
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">{metric.label}</CardTitle>
                        <div className={metric.color}>
                          {metric.icon}
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className={`text-2xl font-bold ${metric.color}`}>
                          {metric.value}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {metric.unit && `Unit: ${metric.unit}`}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              {/* Charts */}
              <div className="grid gap-6 lg:grid-cols-2">
                {/* Trends Chart */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <LineChartIcon className="mr-2 h-5 w-5" />
                      {selectedReport.category} Trends
                    </CardTitle>
                    <CardDescription>
                      Monthly trends for key parameters
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {analyticsData && (
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={analyticsData.trendsData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="month" />
                          <YAxis />
                          <Tooltip />
                          {selectedReportId === "REG-001" && (
                            <>
                              <Line type="monotone" dataKey="pH" stroke="#3B82F6" strokeWidth={2} />
                              <Line type="monotone" dataKey="DO" stroke="#10B981" strokeWidth={2} />
                              <Line type="monotone" dataKey="Temperature" stroke="#EF4444" strokeWidth={2} />
                              <Line type="monotone" dataKey="Turbidity" stroke="#8B5CF6" strokeWidth={2} />
                            </>
                          )}
                          {selectedReportId === "REG-002" && (
                            <>
                              <Line type="monotone" dataKey="AQI" stroke="#10B981" strokeWidth={2} />
                              <Line type="monotone" dataKey="PM25" stroke="#3B82F6" strokeWidth={2} />
                              <Line type="monotone" dataKey="PM10" stroke="#F59E0B" strokeWidth={2} />
                              <Line type="monotone" dataKey="NO2" stroke="#8B5CF6" strokeWidth={2} />
                            </>
                          )}
                          {selectedReportId === "REG-003" && (
                            <>
                              <Line type="monotone" dataKey="totalWaste" stroke="#EF4444" strokeWidth={2} />
                              <Line type="monotone" dataKey="recycled" stroke="#10B981" strokeWidth={2} />
                              <Line type="monotone" dataKey="hazardous" stroke="#F59E0B" strokeWidth={2} />
                            </>
                          )}
                        </LineChart>
                      </ResponsiveContainer>
                    )}
                  </CardContent>
                </Card>

                {/* Compliance Chart */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <PieChartIcon className="mr-2 h-5 w-5" />
                      Parameter Compliance
                    </CardTitle>
                    <CardDescription>
                      Compliance rates by parameter
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {analyticsData && (
                      <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                          <Pie
                            data={analyticsData.complianceData}
                            cx="50%"
                            cy="50%"
                            outerRadius={100}
                            fill="#8884d8"
                            dataKey="value"
                            label={({ name, value }) => `${name}: ${value}%`}
                          >
                            {analyticsData.complianceData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value) => [`${value}%`, "Compliance"]} />
                        </PieChart>
                      </ResponsiveContainer>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Report Summary */}
              <Card>
                <CardHeader>
                  <CardTitle>Report Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="font-medium">Report ID:</span>
                        <Badge variant="outline">{selectedReport.id}</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">Category:</span>
                        <span>{selectedReport.category}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">Department:</span>
                        <span>{selectedReport.department}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">Status:</span>
                        <Badge className={selectedReport.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                          {selectedReport.status}
                        </Badge>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="font-medium">Created By:</span>
                        <span>{selectedReport.createdBy}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">Created Date:</span>
                        <span>{new Date(selectedReport.createdDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">Overall Compliance:</span>
                        <span className={`font-medium ${selectedReport.compliance >= 90 ? 'text-green-600' : 'text-yellow-600'}`}>
                          {selectedReport.compliance}%
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">Segment:</span>
                        <Badge variant="outline">{selectedReport.segment}</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
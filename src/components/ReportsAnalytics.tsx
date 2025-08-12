import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"
import { Input } from "./ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table"
import { 
  Search, 
  Filter,
  Download,
  Eye,
  FileText,
  TrendingUp,
  Calendar,
  Building2,
  BarChart3,
  PieChart,
  LineChart,
  Activity
} from "lucide-react"
import { toast } from "sonner@2.0.3"
import { AnalyticsConfiguration } from "./AnalyticsConfiguration"

interface Report {
  id: string
  title: string
  segment: string
  status: 'active' | 'archived' | 'draft'
  category: string
  department: string
  createdBy: string
  createdDate: string
  compliance: number
  description: string
  reportType: string
}

const mockReports: Report[] = [
  {
    id: "REG-001",
    title: "Water Quality Analysis Q2 2024",
    segment: "Segment Wise",
    status: "active",
    category: "Water Quality",
    department: "Manufacturing",
    createdBy: "John Smith",
    createdDate: "2024-06-15",
    compliance: 95,
    description: "Manufacturing unit monitoring pH, dissolved oxygen, temperature, and turbidity monitoring",
    reportType: "Environmental Monitoring"
  },
  {
    id: "REG-002", 
    title: "Air Quality Monitoring June 2024",
    segment: "Segment Wise",
    status: "active",
    category: "Air Quality",
    department: "Manufacturing",
    createdBy: "Sarah Johnson",
    createdDate: "2024-06-10",
    compliance: 92,
    description: "Monitors air quality at monitoring stations",
    reportType: "Environmental Monitoring"
  },
  {
    id: "REG-003",
    title: "Waste Management Analysis Q2",
    segment: "Segment Wise", 
    status: "active",
    category: "Waste Management",
    department: "Operations",
    createdBy: "Robert Kim",
    createdDate: "2024-06-20",
    compliance: 88,
    description: "Quarterly waste management report analyzing solid waste disposal, recycling rates, and hazardous material handling",
    reportType: "Waste Management"
  },
  {
    id: "REG-004",
    title: "Energy Consumption Report May 2024",
    segment: "Department Wise",
    status: "archived",
    category: "Energy Management",
    department: "Manufacturing",
    createdBy: "Mike Davis",
    createdDate: "2024-05-30",
    compliance: 87,
    description: "Monthly energy consumption analysis across all manufacturing units",
    reportType: "Energy Management"
  },
  {
    id: "REG-005",
    title: "ISO 14001 Compliance Assessment",
    segment: "Segment Wise",
    status: "active", 
    category: "ISO Management",
    department: "Quality",
    createdBy: "Lisa Chen",
    createdDate: "2024-06-25",
    compliance: 96,
    description: "Comprehensive ISO 14001 environmental management system compliance assessment",
    reportType: "ISO Compliance"
  }
]

const categories = ["All Categories", "Water Quality", "Air Quality", "Waste Management", "Energy Management", "ISO Management"]
const departments = ["All Departments", "Manufacturing", "Operations", "Quality", "Safety", "Environmental"]
const segments = ["All Segments", "Segment Wise", "Department Wise", "Location Wise"]
const statuses = ["All Status", "active", "archived", "draft"]

export function ReportsAnalytics() {
  const [activeTab, setActiveTab] = useState("reports")
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("All Categories")
  const [departmentFilter, setDepartmentFilter] = useState("All Departments")
  const [segmentFilter, setSegmentFilter] = useState("All Segments")
  const [statusFilter, setStatusFilter] = useState("All Status")

  const filteredReports = mockReports.filter(report => {
    const matchesSearch = report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.createdBy.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === "All Categories" || report.category === categoryFilter
    const matchesDepartment = departmentFilter === "All Departments" || report.department === departmentFilter
    const matchesSegment = segmentFilter === "All Segments" || report.segment === segmentFilter
    const matchesStatus = statusFilter === "All Status" || report.status === statusFilter
    
    return matchesSearch && matchesCategory && matchesDepartment && matchesSegment && matchesStatus
  })

  const handleViewReport = (reportId: string) => {
    const report = mockReports.find(r => r.id === reportId)
    if (report) {
      toast.success(`Opening report: ${report.title}`)
    }
  }

  const handleExportReport = (reportId: string) => {
    const report = mockReports.find(r => r.id === reportId)
    if (report) {
      toast.success(`Exporting report: ${report.title}`)
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800">Active</Badge>
      case 'archived':
        return <Badge className="bg-gray-100 text-gray-800">Archived</Badge>
      case 'draft':
        return <Badge className="bg-yellow-100 text-yellow-800">Draft</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800">Unknown</Badge>
    }
  }

  const getComplianceColor = (compliance: number) => {
    if (compliance >= 95) return 'text-green-600'
    if (compliance >= 90) return 'text-blue-600'
    if (compliance >= 85) return 'text-yellow-600'
    return 'text-red-600'
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Reports & Analytics</h1>
          <p className="text-muted-foreground">Comprehensive environmental monitoring reports and data analytics</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export All
          </Button>
          <Button>
            <FileText className="mr-2 h-4 w-4" />
            Generate Report
          </Button>
        </div>
      </div>

      {/* Tab Navigation */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="reports" className="flex items-center space-x-2">
            <FileText className="h-4 w-4" />
            <span>Reports</span>
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center space-x-2">
            <BarChart3 className="h-4 w-4" />
            <span>Analytics</span>
          </TabsTrigger>
        </TabsList>

        {/* Reports Tab */}
        <TabsContent value="reports" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div className="relative">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search reports..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8"
                  />
                </div>
                
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(category => (
                      <SelectItem key={category} value={category}>{category}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map(department => (
                      <SelectItem key={department} value={department}>{department}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={segmentFilter} onValueChange={setSegmentFilter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {segments.map(segment => (
                      <SelectItem key={segment} value={segment}>{segment}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {statuses.map(status => (
                      <SelectItem key={status} value={status}>{status}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Reports List */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="mr-2 h-5 w-5" />
                Environmental Reports ({filteredReports.length})
              </CardTitle>
              <CardDescription>
                Generated environmental monitoring reports with compliance tracking
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Report Details</TableHead>
                    <TableHead>Segment & Status</TableHead>
                    <TableHead>Category & Department</TableHead>
                    <TableHead>Created By</TableHead>
                    <TableHead>Created Date</TableHead>
                    <TableHead>Compliance</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredReports.map((report) => (
                    <TableRow key={report.id} className="hover:bg-muted/50">
                      <TableCell>
                        <div>
                          <div className="font-medium">{report.title}</div>
                          <div className="text-sm text-muted-foreground">{report.id}</div>
                          <div className="text-xs text-muted-foreground max-w-xs truncate">
                            {report.description}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <Badge variant="outline">{report.segment}</Badge>
                          {getStatusBadge(report.status)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="text-sm font-medium">{report.category}</div>
                          <div className="text-sm text-muted-foreground flex items-center">
                            <Building2 className="mr-1 h-3 w-3" />
                            {report.department}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">{report.createdBy}</div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm flex items-center">
                          <Calendar className="mr-1 h-3 w-3" />
                          {formatDate(report.createdDate)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className={`text-sm font-medium ${getComplianceColor(report.compliance)}`}>
                          {report.compliance}%
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleViewReport(report.id)}
                            className="hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleExportReport(report.id)}
                            className="hover:bg-green-50 hover:text-green-700 hover:border-green-200"
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {filteredReports.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <FileText className="mx-auto h-12 w-12 mb-4 opacity-50" />
                  <p>No reports found matching your criteria</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <AnalyticsConfiguration reports={mockReports} />
        </TabsContent>
      </Tabs>

      {/* Reports Statistics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Reports</CardTitle>
            <FileText className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{mockReports.length}</div>
            <p className="text-xs text-muted-foreground">
              Generated reports
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Reports</CardTitle>
            <Activity className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {mockReports.filter(r => r.status === 'active').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Currently active
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Compliance</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {Math.round(mockReports.reduce((sum, r) => sum + r.compliance, 0) / mockReports.length)}%
            </div>
            <p className="text-xs text-muted-foreground">
              Across all reports
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Categories</CardTitle>
            <PieChart className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {categories.length - 1}
            </div>
            <p className="text-xs text-muted-foreground">
              Report categories
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
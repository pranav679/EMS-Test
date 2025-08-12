import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"
import { Input } from "./ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table"
import { 
  Plus, 
  Search, 
  Filter, 
  Download,
  Eye,
  Edit,
  Calendar,
  TreePine,
  Users,
  FileText,
  BarChart3,
  Activity,
  Clock,
  CheckCircle,
  AlertCircle
} from "lucide-react"
import { toast } from "sonner@2.0.3"

interface Project {
  id: string
  loaNumber: string
  title: string
  location: string
  manager: string
  startDate: string
  completionDate: string
  budget: number
  status: 'planning' | 'in-progress' | 'review' | 'completed'
  progress: number
  assignedTo: string
  createdDate: string
  lastActivity: string
}

const mockProjects: Project[] = [
  {
    id: "1",
    loaNumber: "LOA-2024-001",
    title: "Water Treatment Plant Upgrade",
    location: "Site A - Industrial Zone",
    manager: "Sarah Johnson (SSE)",
    startDate: "2024-01-15",
    completionDate: "2024-06-30",
    budget: 2500000,
    status: "in-progress",
    progress: 65,
    assignedTo: "Sarah Johnson (SSE)",
    createdDate: "2024-01-10",
    lastActivity: "2 hours ago"
  },
  {
    id: "2", 
    loaNumber: "LOA-2024-002",
    title: "Solar Panel Installation",
    location: "Site B - Manufacturing",
    manager: "David Brown (NSE)",
    startDate: "2024-02-01",
    completionDate: "2024-08-15",
    budget: 1800000,
    status: "planning",
    progress: 25,
    assignedTo: "David Brown (NSE)",
    createdDate: "2024-01-28",
    lastActivity: "1 day ago"
  },
  {
    id: "3",
    loaNumber: "LOA-2024-003", 
    title: "Waste Management System",
    location: "Site C - Warehouse",
    manager: "Lisa Chen (Staff)",
    startDate: "2023-11-01",
    completionDate: "2024-03-30",
    budget: 950000,
    status: "review",
    progress: 95,
    assignedTo: "Lisa Chen (Staff)",
    createdDate: "2023-10-25",
    lastActivity: "5 hours ago"
  },
  {
    id: "4",
    loaNumber: "LOA-2023-045",
    title: "Air Quality Monitoring Setup",
    location: "Site D - Processing Unit",
    manager: "Mike Davis (HSE)",
    startDate: "2023-08-01",
    completionDate: "2023-12-15",
    budget: 750000,
    status: "completed",
    progress: 100,
    assignedTo: "Mike Davis (HSE)",
    createdDate: "2023-07-20",
    lastActivity: "2 weeks ago"
  }
]

const recentActivities = [
  {
    id: "1",
    type: "update",
    message: "Project LOA-2024-001 updated",
    details: "Environmental impact assessment completed",
    time: "2 hours ago",
    user: "Sarah Johnson"
  },
  {
    id: "2",
    type: "create", 
    message: "New project LOA-2024-004 created",
    details: "Green Energy Initiative project initiated",
    time: "1 day ago",
    user: "John Smith"
  },
  {
    id: "3",
    type: "review",
    message: "Project LOA-2024-002 submitted for review",
    details: "Final documentation review pending",
    time: "2 days ago",
    user: "David Brown"
  },
  {
    id: "4",
    type: "complete",
    message: "Project LOA-2023-045 completed",
    details: "All deliverables successfully submitted",
    time: "1 week ago",
    user: "Mike Davis"
  }
]

interface EPMProjectDashboardProps {
  onCreateProject: () => void
  onViewProject: (projectId: string) => void
  onEditProject: (projectId: string) => void
  onConsolidatedReports: () => void
  onAnalytics: () => void
}

export function EPMProjectDashboard({ 
  onCreateProject, 
  onViewProject, 
  onEditProject,
  onConsolidatedReports,
  onAnalytics 
}: EPMProjectDashboardProps) {
  const [projects, setProjects] = useState<Project[]>(mockProjects)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [timeFilter, setTimeFilter] = useState("all")

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.loaNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.manager.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || project.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>
      case 'in-progress':
        return <Badge className="bg-blue-100 text-blue-800">In Progress</Badge>
      case 'planning':
        return <Badge className="bg-yellow-100 text-yellow-800">Planning</Badge>
      case 'review':
        return <Badge className="bg-purple-100 text-purple-800">Review</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800">Unknown</Badge>
    }
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'update':
        return <Edit className="h-4 w-4 text-blue-500" />
      case 'create':
        return <Plus className="h-4 w-4 text-green-500" />
      case 'review':
        return <Eye className="h-4 w-4 text-purple-500" />
      case 'complete':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      default:
        return <Activity className="h-4 w-4 text-gray-500" />
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short', 
      day: 'numeric'
    })
  }

  // Statistics calculations
  const totalProjects = projects.length
  const activeProjects = projects.filter(p => p.status === 'in-progress' || p.status === 'planning').length
  const completedProjects = projects.filter(p => p.status === 'completed').length
  const totalBudget = projects.reduce((sum, p) => sum + p.budget, 0)
  const teamMembers = [...new Set(projects.map(p => p.manager))].length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">EPM Project Dashboard</h1>
          <p className="text-muted-foreground">Manage environmental project monitoring and reporting</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={onAnalytics}>
            <BarChart3 className="mr-2 h-4 w-4" />
            Analytics
          </Button>
          <Button variant="outline" onClick={onConsolidatedReports}>
            <FileText className="mr-2 h-4 w-4" />
            Consolidated Reports
          </Button>
          <Button onClick={onCreateProject}>
            <Plus className="mr-2 h-4 w-4" />
            Create New Project
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
            <TreePine className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{activeProjects}</div>
            <p className="text-xs text-muted-foreground">
              Currently in progress
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed Projects</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{completedProjects}</div>
            <p className="text-xs text-muted-foreground">
              Successfully finished
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Team Members</CardTitle>
            <Users className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{teamMembers}</div>
            <p className="text-xs text-muted-foreground">
              Active contributors
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Project Reports</CardTitle>
            <FileText className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{totalProjects * 3}</div>
            <p className="text-xs text-muted-foreground">
              Generated reports
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Projects Table */}
        <div className="lg:col-span-2 space-y-4">
          {/* Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search projects..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-8"
                    />
                  </div>
                </div>
                
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="planning">Planning</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="review">Review</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={timeFilter} onValueChange={setTimeFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Time period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Time</SelectItem>
                    <SelectItem value="monthly">This Month</SelectItem>
                    <SelectItem value="quarterly">This Quarter</SelectItem>
                    <SelectItem value="yearly">This Year</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Recent Projects */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TreePine className="mr-2 h-5 w-5" />
                Recent Projects ({filteredProjects.length})
              </CardTitle>
              <CardDescription>Latest environmental monitoring projects</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {filteredProjects.slice(0, 5).map((project) => (
                  <div key={project.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <div>
                          <h4 className="font-medium">{project.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            {project.loaNumber} • {project.location}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Assigned to: {project.assignedTo}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        {getStatusBadge(project.status)}
                        <p className="text-xs text-muted-foreground mt-1">
                          {project.progress}% complete
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onViewProject(project.id)}
                          className="hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200"
                        >
                          <Eye className="h-4 w-4" />
                          Preview
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onEditProject(project.id)}
                          className="hover:bg-green-50 hover:text-green-700 hover:border-green-200"
                        >
                          <Edit className="h-4 w-4" />
                          Edit
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {filteredProjects.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <TreePine className="mx-auto h-12 w-12 mb-4 opacity-50" />
                  <p>No projects found matching your criteria</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Project Activities */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="mr-2 h-5 w-5" />
                Project Activities
              </CardTitle>
              <CardDescription>Recent project updates and changes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{activity.message}</p>
                    <p className="text-xs text-muted-foreground">{activity.details}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <p className="text-xs text-muted-foreground">{activity.user}</p>
                      <span className="text-xs text-muted-foreground">•</span>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                </div>
              ))}
              
              <Button variant="outline" className="w-full mt-4">
                View All Activities
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Quick Actions */}
      <Card className="border-blue-200 bg-blue-50/50">
        <CardContent className="pt-6">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Plus className="h-4 w-4 text-blue-600" />
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-blue-900">Quick Actions</h4>
              <p className="text-sm text-blue-700 mt-1">
                Start managing your environmental projects with comprehensive tracking and reporting tools.
              </p>
              <div className="flex items-center space-x-2 mt-3">
                <Button size="sm" onClick={onCreateProject} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="mr-2 h-3 w-3" />
                  Create Project
                </Button>
                <Button variant="outline" size="sm" onClick={onConsolidatedReports} className="text-blue-700 border-blue-200">
                  <FileText className="mr-2 h-3 w-3" />
                  Generate Report
                </Button>
                <Button variant="outline" size="sm" onClick={onAnalytics} className="text-blue-700 border-blue-200">
                  <BarChart3 className="mr-2 h-3 w-3" />
                  View Analytics
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
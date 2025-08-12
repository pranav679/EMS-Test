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
  Edit, 
  Copy,
  Trash2,
  Eye,
  FileText,
  Calendar,
  User,
  Building2,
  Filter
} from "lucide-react"
import { toast } from "sonner@2.0.3"
import { FormBuilderExamples } from "./FormBuilderExamples"

interface FormTemplate {
  id: string
  title: string
  description: string
  department: string
  createdBy: string
  createdDate: string
  lastModified: string
  parametersCount: number
  status: 'draft' | 'published'
  usageCount: number
}

interface ExampleTemplate {
  id: string
  title: string
  description: string
  department: string
  category: 'water' | 'air' | 'waste' | 'energy' | 'safety' | 'general'
  parametersCount: number
  icon: React.ReactNode
  parameters: Array<{
    parameter: string
    unit: string
    standardValue: string
  }>
}

const mockFormTemplates: FormTemplate[] = [
  {
    id: "ft-001",
    title: "Water Quality Monitoring Form",
    description: "Standard water quality assessment template for manufacturing facilities",
    department: "Water Quality",
    createdBy: "Sarah Johnson (EO)",
    createdDate: "2024-06-15",
    lastModified: "2024-07-20",
    parametersCount: 8,
    status: "published",
    usageCount: 24
  },
  {
    id: "ft-002", 
    title: "Air Quality Assessment Template",
    description: "Comprehensive air quality monitoring for industrial operations",
    department: "Air Quality",
    createdBy: "Mike Davis (HSE)",
    createdDate: "2024-07-01",
    lastModified: "2024-07-18",
    parametersCount: 6,
    status: "published",
    usageCount: 15
  },
  {
    id: "ft-003",
    title: "Waste Management Report",
    description: "Weekly waste disposal and management tracking form",
    department: "Waste Management", 
    createdBy: "Lisa Chen (Manager)",
    createdDate: "2024-07-10",
    lastModified: "2024-07-22",
    parametersCount: 12,
    status: "draft",
    usageCount: 3
  }
]

interface FormBuilderListProps {
  onCreateNew: () => void
  onEditTemplate: (templateId: string) => void
  onNavigateBack: () => void
}

function EmptyState({ onCreateNew, onBrowseExamples }: { onCreateNew: () => void, onBrowseExamples: () => void }) {
  return (
    <Card className="border-2 border-dashed border-muted-foreground/25">
      <CardContent className="flex flex-col items-center justify-center py-16">
        <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-6">
          <FileText className="h-12 w-12 text-blue-500" />
        </div>
        <h3 className="text-xl font-semibold mb-2">No Form Templates Yet</h3>
        <p className="text-muted-foreground text-center mb-6 max-w-md">
          Get started by creating your first environmental monitoring form template. 
          Templates can be reused to generate multiple forms quickly.
        </p>
        <div className="flex items-center space-x-3">
          <Button onClick={onCreateNew} size="lg">
            <Plus className="mr-2 h-5 w-5" />
            Create Your First Template
          </Button>
          <Button variant="outline" size="lg" onClick={onBrowseExamples}>
            <Eye className="mr-2 h-5 w-5" />
            Browse Examples
          </Button>
        </div>
        <div className="mt-8 text-sm text-muted-foreground">
          💡 Tip: Start with common parameters like pH, temperature, and dissolved oxygen
        </div>
      </CardContent>
    </Card>
  )
}

export function FormBuilderList({ onCreateNew, onEditTemplate, onNavigateBack }: FormBuilderListProps) {
  const [templates, setTemplates] = useState<FormTemplate[]>(mockFormTemplates)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [departmentFilter, setDepartmentFilter] = useState("all")
  const [isExamplesOpen, setIsExamplesOpen] = useState(false)

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.createdBy.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || template.status === statusFilter
    const matchesDepartment = departmentFilter === "all" || template.department === departmentFilter
    
    return matchesSearch && matchesStatus && matchesDepartment
  })

  const handleDuplicate = (template: FormTemplate) => {
    const newTemplate: FormTemplate = {
      ...template,
      id: `ft-${Date.now()}`,
      title: `${template.title} (Copy)`,
      createdDate: new Date().toISOString().split('T')[0],
      lastModified: new Date().toISOString().split('T')[0],
      status: 'draft',
      usageCount: 0
    }
    
    setTemplates(prev => [newTemplate, ...prev])
    toast.success(`Template "${template.title}" duplicated successfully`)
  }

  const handleDelete = (templateId: string) => {
    const template = templates.find(t => t.id === templateId)
    setTemplates(prev => prev.filter(t => t.id !== templateId))
    toast.success(`Template "${template?.title}" deleted successfully`)
  }

  const handleSelectExample = (exampleTemplate: ExampleTemplate) => {
    // Convert example template to form template format
    const newTemplate: FormTemplate = {
      id: `ft-${Date.now()}`,
      title: exampleTemplate.title,
      description: exampleTemplate.description,
      department: exampleTemplate.department,
      createdBy: "System Template",
      createdDate: new Date().toISOString().split('T')[0],
      lastModified: new Date().toISOString().split('T')[0],
      parametersCount: exampleTemplate.parametersCount,
      status: 'draft',
      usageCount: 0
    }
    
    setTemplates(prev => [newTemplate, ...prev])
    setIsExamplesOpen(false)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'published':
        return <Badge className="bg-green-100 text-green-800">Published</Badge>
      case 'draft':
        return <Badge className="bg-yellow-100 text-yellow-800">Draft</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800">Unknown</Badge>
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short', 
      day: 'numeric'
    })
  }

  const departments = [...new Set(templates.map(t => t.department))]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Form Builder</h1>
          <p className="text-muted-foreground">Create and manage environmental monitoring form templates</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={() => setIsExamplesOpen(true)}>
            <Eye className="mr-2 h-4 w-4" />
            Browse Examples
          </Button>
          <Button onClick={onCreateNew}>
            <Plus className="mr-2 h-4 w-4" />
            Create New Template
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Templates</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{templates.length}</div>
            <p className="text-xs text-muted-foreground">
              {templates.filter(t => t.status === 'published').length} published
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Usage</CardTitle>
            <Copy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {templates.reduce((sum, t) => sum + t.usageCount, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Forms generated from templates
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Departments</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{departments.length}</div>
            <p className="text-xs text-muted-foreground">
              Using form templates
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Parameters</CardTitle>
            <Filter className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {templates.length ? Math.round(templates.reduce((sum, t) => sum + t.parametersCount, 0) / templates.length) : 0}
            </div>
            <p className="text-xs text-muted-foreground">
              Per template
            </p>
          </CardContent>
        </Card>
      </div>

      {templates.length === 0 ? (
        <EmptyState onCreateNew={onCreateNew} onBrowseExamples={() => setIsExamplesOpen(true)} />
      ) : (
        <>
          {/* Filters and Search */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search templates..."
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
                    <SelectItem value="published">Published</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    {departments.map(dept => (
                      <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Templates Table */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="mr-2 h-5 w-5" />
                Form Templates ({filteredTemplates.length})
              </CardTitle>
              <CardDescription>Manage your environmental monitoring form templates</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Template Details</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Parameters</TableHead>
                    <TableHead>Usage</TableHead>
                    <TableHead>Last Modified</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTemplates.map((template) => (
                    <TableRow key={template.id} className="hover:bg-muted/50">
                      <TableCell>
                        <div>
                          <div className="font-medium">{template.title}</div>
                          <div className="text-sm text-muted-foreground">
                            {template.description}
                          </div>
                          <div className="text-xs text-muted-foreground mt-1">
                            Created by {template.createdBy}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Building2 className="mr-2 h-4 w-4 text-muted-foreground" />
                          {template.department}
                        </div>
                      </TableCell>
                      <TableCell>
                        {getStatusBadge(template.status)}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {template.parametersCount} params
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Copy className="mr-2 h-4 w-4 text-muted-foreground" />
                          {template.usageCount}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                          {formatDate(template.lastModified)}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onEditTemplate(template.id)}
                            className="hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200"
                          >
                            <Edit className="h-4 w-4" />
                            Edit
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDuplicate(template)}
                            className="hover:bg-green-50 hover:text-green-700 hover:border-green-200"
                          >
                            <Copy className="h-4 w-4" />
                            Duplicate
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(template.id)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50 hover:border-red-200"
                          >
                            <Trash2 className="h-4 w-4" />
                            Delete
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </>
      )}

      {/* Quick Actions */}
      <Card className="border-blue-200 bg-blue-50/50">
        <CardContent className="pt-6">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Plus className="h-4 w-4 text-blue-600" />
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-blue-900">Quick Start</h4>
              <p className="text-sm text-blue-700 mt-1">
                Create your first template or choose from common environmental monitoring patterns.
              </p>
              <div className="flex items-center space-x-2 mt-3">
                <Button size="sm" onClick={onCreateNew} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="mr-2 h-3 w-3" />
                  Create Template
                </Button>
                <Button variant="outline" size="sm" onClick={() => setIsExamplesOpen(true)} className="text-blue-700 border-blue-200">
                  <FileText className="mr-2 h-3 w-3" />
                  Browse Examples
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Examples Modal */}
      <FormBuilderExamples
        isOpen={isExamplesOpen}
        onClose={() => setIsExamplesOpen(false)}
        onSelectTemplate={handleSelectExample}
      />
    </div>
  )
}
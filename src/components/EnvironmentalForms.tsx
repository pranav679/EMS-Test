import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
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
  Eye, 
  Edit, 
  Download, 
  Search, 
  Filter,
  Plus,
  FileText,
  Calendar,
  User,
  Building2
} from "lucide-react"
import { FormPreviewModal } from "./FormPreviewModal"
import { NewFormModal } from "./NewFormModal"
import { toast } from "sonner@2.0.3"

interface EnvironmentalForm {
  id: string
  formId: string
  title: string
  status: 'in-progress' | 'submitted' | 'review' | 'overdue'
  department: string
  assignedTo: string
  deadline: string
  usageCount: number
  createdBy: string
  createdDate: string
  description?: string
}

const formsData: EnvironmentalForm[] = [
  {
    id: "1",
    formId: "ENV-001",
    title: "Water Quality Monitoring - Q1 2024",
    status: "in-progress",
    department: "Manufacturing",
    assignedTo: "Sarah Johnson (SSE)",
    deadline: "2024-07-15",
    usageCount: 12,
    createdBy: "Mike Davis (EO)",
    createdDate: "2024-07-01",
    description: "Quarterly water quality assessment for manufacturing facility"
  },
  {
    id: "2", 
    formId: "ENV-002",
    title: "Air Quality Assessment - June 2024",
    status: "review",
    department: "Manufacturing",
    assignedTo: "Tom Wilson (HSE)",
    deadline: "2024-07-10",
    usageCount: 8,
    createdBy: "Lisa Chen (EO)",
    createdDate: "2024-06-15"
  },
  {
    id: "3",
    formId: "ENV-003", 
    title: "Waste Management Report",
    status: "overdue",
    department: "Operations",
    assignedTo: "Lisa Chen (Staff)",
    deadline: "2024-06-25",
    usageCount: 15,
    createdBy: "David Kim (Manager)",
    createdDate: "2024-06-01"
  },
  {
    id: "4",
    formId: "ENV-004",
    title: "Energy Consumption Analysis", 
    status: "submitted",
    department: "Electrical",
    assignedTo: "David Brown (NSE)",
    deadline: "2024-07-20",
    usageCount: 6,
    createdBy: "Emma Wilson (EO)",
    createdDate: "2024-07-05"
  },
  {
    id: "5",
    formId: "ENV-005",
    title: "Noise Level Assessment",
    status: "in-progress", 
    department: "Safety",
    assignedTo: "Maria Garcia (HSE)",
    deadline: "2024-07-25",
    usageCount: 4,
    createdBy: "John Smith (Manager)",
    createdDate: "2024-07-10"
  }
]

function getStatusBadge(status: string) {
  switch (status) {
    case 'in-progress':
      return <Badge className="bg-blue-100 text-blue-800">In Progress</Badge>
    case 'submitted':
      return <Badge className="bg-green-100 text-green-800">Submitted</Badge>
    case 'review':
      return <Badge className="bg-yellow-100 text-yellow-800">Review</Badge>
    case 'overdue':
      return <Badge className="bg-red-100 text-red-800">Overdue</Badge>
    default:
      return <Badge className="bg-gray-100 text-gray-800">Unknown</Badge>
  }
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short', 
    day: 'numeric'
  })
}

export function EnvironmentalForms() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [departmentFilter, setDepartmentFilter] = useState("all")
  const [selectedForm, setSelectedForm] = useState<EnvironmentalForm | null>(null)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const [isNewFormOpen, setIsNewFormOpen] = useState(false)
  const [forms, setForms] = useState<EnvironmentalForm[]>(formsData)

  const filteredForms = forms.filter(form => {
    const matchesSearch = form.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         form.formId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         form.assignedTo.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || form.status === statusFilter
    const matchesDepartment = departmentFilter === "all" || form.department === departmentFilter
    
    return matchesSearch && matchesStatus && matchesDepartment
  })

  const handlePreview = (form: EnvironmentalForm) => {
    setSelectedForm(form)
    setIsPreviewOpen(true)
  }

  const handleEdit = (form: EnvironmentalForm) => {
    setSelectedForm(form)
    setIsPreviewOpen(true)
    toast.success(`Opening ${form.formId} in edit mode`)
  }

  const handleDownload = async (form: EnvironmentalForm) => {
    try {
      // Show loading toast
      const loadingToast = toast.loading(`Preparing ${form.formId} for download...`)
      
      // Simulate download preparation
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Create mock PDF content
      const mockPdfContent = `Environmental Form Report
      
Form ID: ${form.formId}
Title: ${form.title}
Department: ${form.department}
Status: ${form.status}
Assigned To: ${form.assignedTo}
Deadline: ${formatDate(form.deadline)}
Created By: ${form.createdBy}
Created Date: ${formatDate(form.createdDate)}

Environmental Parameters:
- pH Level: 7.2
- Dissolved Oxygen: 6.5 mg/L
- Temperature: 25°C
- Turbidity: 3.2 NTU
- Sample Location: Main Treatment Plant
- Testing Date: 26-06-2024
- Technician: John Anderson
- Notes: Sample collected during peak hours

Generated on: ${new Date().toLocaleString()}
      `

      // Create and download file
      const blob = new Blob([mockPdfContent], { type: 'text/plain' })
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${form.formId}-${form.title.replace(/\s+/g, '-')}.txt`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)

      // Dismiss loading toast and show success
      toast.dismiss(loadingToast)
      toast.success(`${form.formId} downloaded successfully!`)
    } catch (error) {
      toast.error(`Failed to download ${form.formId}. Please try again.`)
    }
  }

  const handleNewForm = () => {
    setIsNewFormOpen(true)
    toast.info("Opening Form Builder...")
  }

  const handleFormCreated = (newForm: Omit<EnvironmentalForm, 'id'>) => {
    const form: EnvironmentalForm = {
      ...newForm,
      id: (forms.length + 1).toString(),
      usageCount: 0,
      createdDate: new Date().toISOString().split('T')[0],
      createdBy: "John Doe (Admin)"
    }
    
    setForms(prev => [form, ...prev])
    setIsNewFormOpen(false)
    toast.success(`Form ${form.formId} created successfully!`)
  }

  const departments = [...new Set(forms.map(form => form.department))]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Environmental Forms</h1>
          <p className="text-muted-foreground">Manage and track environmental monitoring forms</p>
        </div>
        <Button onClick={handleNewForm}>
          <Plus className="mr-2 h-4 w-4" />
          New Form
        </Button>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search forms..."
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
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="submitted">Submitted</SelectItem>
                <SelectItem value="review">Review</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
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

      {/* Forms Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <FileText className="mr-2 h-5 w-5" />
            Forms Overview ({filteredForms.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Form Details</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead>Deadline</TableHead>
                <TableHead>Usage Count</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredForms.map((form) => (
                <TableRow key={form.id} className="hover:bg-muted/50">
                  <TableCell>
                    <div>
                      <div className="font-medium">{form.title}</div>
                      <div className="text-sm text-muted-foreground">
                        Form ID: {form.formId}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(form.status)}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Building2 className="mr-2 h-4 w-4 text-muted-foreground" />
                      {form.department}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <User className="mr-2 h-4 w-4 text-muted-foreground" />
                      {form.assignedTo}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                      {formatDate(form.deadline)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{form.usageCount}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handlePreview(form)}
                        className="hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200"
                      >
                        <Eye className="h-4 w-4" />
                        Preview
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(form)}
                        className="text-green-600 hover:text-green-700 hover:bg-green-50 hover:border-green-200"
                      >
                        <Edit className="h-4 w-4" />
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDownload(form)}
                        className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 hover:border-blue-200"
                      >
                        <Download className="h-4 w-4" />
                        Download
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Form Preview Modal */}
      {selectedForm && (
        <FormPreviewModal
          form={selectedForm}
          isOpen={isPreviewOpen}
          onClose={() => setIsPreviewOpen(false)}
        />
      )}

      {/* New Form Modal */}
      <NewFormModal
        isOpen={isNewFormOpen}
        onClose={() => setIsNewFormOpen(false)}
        onFormCreated={handleFormCreated}
      />
    </div>
  )
}
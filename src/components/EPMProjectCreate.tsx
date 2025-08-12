import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { Badge } from "./ui/badge"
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
  Trash2, 
  Save,
  Eye,
  ArrowLeft,
  Settings,
  Columns,
  TreePine,
  FileText
} from "lucide-react"
import { toast } from "sonner@2.0.3"

interface BasicDetail {
  id: string
  fieldName: string
  value: string
  notes: string
}

interface ProjectData {
  id: string
  parameter: string
  unit: string
  standardValue: string
  measuredValue: string
  remarks: string
}

interface ProjectFormData {
  loaNumber: string
  projectTitle: string
  assignedTo: string
  basicDetails: BasicDetail[]
  projectData: ProjectData[]
}

const staffMembers = [
  "Sarah Johnson (SSE)",
  "Tom Wilson (HSE)", 
  "Lisa Chen (Staff)",
  "David Brown (NSE)",
  "Maria Garcia (HSE)",
  "John Anderson (Tech)",
  "Emma Wilson (EO)",
  "Mike Davis (EO)"
]

const commonParameters = [
  { parameter: "Environmental Impact", unit: "Score", standardValue: "1-10" },
  { parameter: "Energy Consumption", unit: "kWh", standardValue: "< Baseline" },
  { parameter: "Water Usage", unit: "Liters", standardValue: "< 1000L/day" },
  { parameter: "Waste Generated", unit: "kg", standardValue: "< 50kg/day" },
  { parameter: "CO2 Emissions", unit: "tons", standardValue: "< 5 tons/month" },
  { parameter: "Air Quality Index", unit: "AQI", standardValue: "< 100" },
  { parameter: "Noise Level", unit: "dB", standardValue: "< 85 dB" },
  { parameter: "Soil Quality", unit: "pH", standardValue: "6.5-7.5" }
]

interface EPMProjectCreateProps {
  onNavigateBack: () => void
  onPreview: (projectData: ProjectFormData) => void
  projectId?: string
}

export function EPMProjectCreate({ onNavigateBack, onPreview, projectId }: EPMProjectCreateProps) {
  const [formData, setFormData] = useState<ProjectFormData>({
    loaNumber: `LOA-${new Date().getFullYear()}-${String(Date.now()).slice(-3)}`,
    projectTitle: "",
    assignedTo: "",
    basicDetails: [
      { id: "1", fieldName: "Project Location", value: "", notes: "" },
      { id: "2", fieldName: "Budget Allocated", value: "", notes: "" },
      { id: "3", fieldName: "Start Date", value: "", notes: "" },
      { id: "4", fieldName: "Expected Completion", value: "", notes: "" },
      { id: "5", fieldName: "Project Manager", value: "", notes: "" }
    ],
    projectData: [
      { id: "1", parameter: "Environmental Impact", unit: "Score", standardValue: "1-10", measuredValue: "", remarks: "" },
      { id: "2", parameter: "Energy Consumption", unit: "kWh", standardValue: "< Baseline", measuredValue: "", remarks: "" },
      { id: "3", parameter: "Water Usage", unit: "Liters", standardValue: "< 1000L/day", measuredValue: "", remarks: "" },
      { id: "4", parameter: "CO2 Emissions", unit: "tons", standardValue: "< 5 tons/month", measuredValue: "", remarks: "" }
    ]
  })
  
  const [isModified, setIsModified] = useState(false)

  const handleInputChange = (field: keyof Omit<ProjectFormData, 'basicDetails' | 'projectData'>, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
    setIsModified(true)
  }

  // Basic Details Table Functions
  const addBasicDetailRow = () => {
    const newDetail: BasicDetail = {
      id: Date.now().toString(),
      fieldName: "",
      value: "",
      notes: ""
    }
    setFormData(prev => ({
      ...prev,
      basicDetails: [...prev.basicDetails, newDetail]
    }))
    setIsModified(true)
    toast.success("New row added to basic details")
  }

  const removeBasicDetailRow = (id: string) => {
    if (formData.basicDetails.length <= 1) {
      toast.error("Project must have at least one basic detail")
      return
    }
    
    setFormData(prev => ({
      ...prev,
      basicDetails: prev.basicDetails.filter(detail => detail.id !== id)
    }))
    setIsModified(true)
    toast.success("Row removed from basic details")
  }

  const updateBasicDetail = (id: string, field: keyof BasicDetail, value: string) => {
    setFormData(prev => ({
      ...prev,
      basicDetails: prev.basicDetails.map(detail => 
        detail.id === id ? { ...detail, [field]: value } : detail
      )
    }))
    setIsModified(true)
  }

  // Project Data Table Functions
  const addProjectDataRow = () => {
    const newData: ProjectData = {
      id: Date.now().toString(),
      parameter: "",
      unit: "",
      standardValue: "",
      measuredValue: "",
      remarks: ""
    }
    setFormData(prev => ({
      ...prev,
      projectData: [...prev.projectData, newData]
    }))
    setIsModified(true)
    toast.success("New row added to project data")
  }

  const removeProjectDataRow = (id: string) => {
    if (formData.projectData.length <= 1) {
      toast.error("Project must have at least one data parameter")
      return
    }
    
    setFormData(prev => ({
      ...prev,
      projectData: prev.projectData.filter(data => data.id !== id)
    }))
    setIsModified(true)
    toast.success("Row removed from project data")
  }

  const updateProjectData = (id: string, field: keyof ProjectData, value: string) => {
    setFormData(prev => ({
      ...prev,
      projectData: prev.projectData.map(data => 
        data.id === id ? { ...data, [field]: value } : data
      )
    }))
    setIsModified(true)
  }

  const addParameterFromTemplate = (template: typeof commonParameters[0]) => {
    const newData: ProjectData = {
      id: Date.now().toString(),
      parameter: template.parameter,
      unit: template.unit,
      standardValue: template.standardValue,
      measuredValue: "",
      remarks: ""
    }
    setFormData(prev => ({
      ...prev,
      projectData: [...prev.projectData, newData]
    }))
    setIsModified(true)
    toast.success(`Added ${template.parameter} parameter`)
  }

  const handlePreview = () => {
    if (!formData.projectTitle.trim()) {
      toast.error("Please enter a project title to preview")
      return
    }
    
    if (!formData.assignedTo) {
      toast.error("Please assign the project to a staff member")
      return
    }

    onPreview(formData)
    toast.info("Switching to preview mode")
  }

  const handleCreateProject = () => {
    // Validation
    if (!formData.projectTitle.trim()) {
      toast.error("Please enter a project title")
      return
    }
    if (!formData.assignedTo) {
      toast.error("Please assign the project to a staff member")
      return
    }
    if (formData.basicDetails.length === 0) {
      toast.error("Please add at least one basic detail")
      return
    }
    if (formData.projectData.length === 0) {
      toast.error("Please add at least one data parameter")
      return
    }

    // Check if required fields are filled
    const invalidBasicDetails = formData.basicDetails.filter(detail => !detail.fieldName.trim())
    if (invalidBasicDetails.length > 0) {
      toast.error("Please fill in field names for all basic details")
      return
    }

    const invalidProjectData = formData.projectData.filter(data => !data.parameter.trim())
    if (invalidProjectData.length > 0) {
      toast.error("Please fill in parameter names for all project data")
      return
    }

    // Simulate save
    const action = projectId ? "updated" : "created"
    toast.success(`Project "${formData.projectTitle}" ${action} successfully!`)
    
    // Navigate back after a delay
    setTimeout(() => {
      onNavigateBack()
    }, 1500)
  }

  const pageTitle = projectId ? "Edit Project" : "Create New Project"
  const pageDescription = projectId ? "Modify your EPM project details" : "Set up a new environmental project monitoring report"

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={onNavigateBack}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Projects
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{pageTitle}</h1>
            <p className="text-muted-foreground">{pageDescription}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {isModified && (
            <Badge className="bg-yellow-100 text-yellow-800">
              Unsaved Changes
            </Badge>
          )}
          <Button variant="outline" onClick={handlePreview}>
            <Eye className="mr-2 h-4 w-4" />
            Preview
          </Button>
          <Button onClick={handleCreateProject}>
            <Save className="mr-2 h-4 w-4" />
            Create Project
          </Button>
        </div>
      </div>

      {/* Project Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Settings className="mr-2 h-5 w-5" />
            Project Information
          </CardTitle>
          <CardDescription>Configure the basic project settings and assignment</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Project ID (LOA Number) *</Label>
              <Input
                value={formData.loaNumber}
                onChange={(e) => handleInputChange('loaNumber', e.target.value)}
                placeholder="LOA-2024-XXX"
              />
            </div>
            <div className="space-y-2">
              <Label>Project Title *</Label>
              <Input
                value={formData.projectTitle}
                onChange={(e) => handleInputChange('projectTitle', e.target.value)}
                placeholder="Enter project title"
              />
            </div>
            <div className="space-y-2">
              <Label>Assign to Staff *</Label>
              <Select value={formData.assignedTo} onValueChange={(value) => handleInputChange('assignedTo', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select staff member" />
                </SelectTrigger>
                <SelectContent>
                  {staffMembers.map(staff => (
                    <SelectItem key={staff} value={staff}>{staff}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Basic Details */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center">
                <Columns className="mr-2 h-5 w-5" />
                Basic Details
              </CardTitle>
              <CardDescription>Project location, budget, timeline, and management details</CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={addBasicDetailRow}>
                <Plus className="mr-2 h-4 w-4" />
                Add Row
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="w-[200px]">Field Name *</TableHead>
                  <TableHead className="w-[300px]">Value</TableHead>
                  <TableHead className="w-[200px]">Notes</TableHead>
                  <TableHead className="w-[80px] text-center">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {formData.basicDetails.map((detail) => (
                  <TableRow key={detail.id}>
                    <TableCell>
                      <Input
                        value={detail.fieldName}
                        onChange={(e) => updateBasicDetail(detail.id, 'fieldName', e.target.value)}
                        placeholder="Field name"
                        className="border-0 bg-transparent focus:bg-white focus:border"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        value={detail.value}
                        onChange={(e) => updateBasicDetail(detail.id, 'value', e.target.value)}
                        placeholder="Enter value"
                        className="border-0 bg-transparent focus:bg-white focus:border"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        value={detail.notes}
                        onChange={(e) => updateBasicDetail(detail.id, 'notes', e.target.value)}
                        placeholder="Enter notes"
                        className="border-0 bg-transparent focus:bg-white focus:border"
                      />
                    </TableCell>
                    <TableCell className="text-center">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => removeBasicDetailRow(detail.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        disabled={formData.basicDetails.length <= 1}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="flex justify-between items-center mt-4 pt-4 border-t">
            <div className="text-sm text-muted-foreground">
              {formData.basicDetails.length} detail{formData.basicDetails.length !== 1 ? 's' : ''} configured
            </div>
            <Button variant="outline" onClick={addBasicDetailRow}>
              <Plus className="mr-2 h-4 w-4" />
              Add Another Detail
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Project Data */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center">
                <TreePine className="mr-2 h-5 w-5" />
                Project Data
              </CardTitle>
              <CardDescription>Environmental metrics and measurements for this project</CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={addProjectDataRow}>
                <Plus className="mr-2 h-4 w-4" />
                Add Row
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Quick Add Templates */}
          <div className="mb-6">
            <Label className="text-sm font-medium mb-2 block">Quick Add Common Parameters:</Label>
            <div className="flex flex-wrap gap-2">
              {commonParameters.map((template, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => addParameterFromTemplate(template)}
                  className="text-xs"
                >
                  <Plus className="mr-1 h-3 w-3" />
                  {template.parameter}
                </Button>
              ))}
            </div>
          </div>

          {/* Project Data Table */}
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="w-[200px]">Parameter *</TableHead>
                  <TableHead className="w-[100px]">Unit</TableHead>
                  <TableHead className="w-[150px]">Standard Value</TableHead>
                  <TableHead className="w-[150px]">Measured Value</TableHead>
                  <TableHead className="w-[200px]">Remarks</TableHead>
                  <TableHead className="w-[80px] text-center">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {formData.projectData.map((data) => (
                  <TableRow key={data.id}>
                    <TableCell>
                      <Input
                        value={data.parameter}
                        onChange={(e) => updateProjectData(data.id, 'parameter', e.target.value)}
                        placeholder="Parameter name"
                        className="border-0 bg-transparent focus:bg-white focus:border"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        value={data.unit}
                        onChange={(e) => updateProjectData(data.id, 'unit', e.target.value)}
                        placeholder="Unit"
                        className="border-0 bg-transparent focus:bg-white focus:border"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        value={data.standardValue}
                        onChange={(e) => updateProjectData(data.id, 'standardValue', e.target.value)}
                        placeholder="Standard"
                        className="border-0 bg-transparent focus:bg-white focus:border"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        value={data.measuredValue}
                        onChange={(e) => updateProjectData(data.id, 'measuredValue', e.target.value)}
                        placeholder="Measured"
                        className="border-0 bg-transparent focus:bg-white focus:border"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        value={data.remarks}
                        onChange={(e) => updateProjectData(data.id, 'remarks', e.target.value)}
                        placeholder="Remarks"
                        className="border-0 bg-transparent focus:bg-white focus:border"
                      />
                    </TableCell>
                    <TableCell className="text-center">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => removeProjectDataRow(data.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        disabled={formData.projectData.length <= 1}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {formData.projectData.length === 0 && (
            <div className="text-center py-12 text-muted-foreground border rounded-lg">
              <FileText className="mx-auto h-12 w-12 mb-4 opacity-50" />
              <p>No parameters added yet</p>
              <p className="text-sm">Click "Add Row" or use quick templates above</p>
            </div>
          )}

          <div className="flex justify-between items-center mt-4 pt-4 border-t">
            <div className="text-sm text-muted-foreground">
              {formData.projectData.length} parameter{formData.projectData.length !== 1 ? 's' : ''} configured
            </div>
            <Button variant="outline" onClick={addProjectDataRow}>
              <Plus className="mr-2 h-4 w-4" />
              Add Another Parameter
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-between items-center pt-6 border-t">
        <Button variant="outline" onClick={onNavigateBack}>
          Cancel
        </Button>
        <div className="space-x-2">
          <Button variant="outline" onClick={handlePreview}>
            <Eye className="mr-2 h-4 w-4" />
            Preview Project
          </Button>
          <Button onClick={handleCreateProject}>
            <Save className="mr-2 h-4 w-4" />
            Create Project
          </Button>
        </div>
      </div>
    </div>
  )
}
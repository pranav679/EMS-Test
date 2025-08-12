import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Textarea } from "./ui/textarea"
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
  FileText
} from "lucide-react"
import { toast } from "sonner@2.0.3"

interface FormParameter {
  id: string
  parameter: string
  unit: string
  standardValue: string
  measuredValue: string
  remarks: string
}

interface FormBuilderData {
  formId: string
  title: string
  description: string
  department: string
  assignedTo: string
  deadline: string
  parameters: FormParameter[]
}

const departments = [
  "Manufacturing",
  "Operations", 
  "Electrical",
  "Safety",
  "Water Quality",
  "Air Quality",
  "Waste Management",
  "Energy"
]

const assignees = [
  "Sarah Johnson (SSE)",
  "Tom Wilson (HSE)", 
  "Lisa Chen (Staff)",
  "David Brown (NSE)",
  "Maria Garcia (HSE)",
  "John Anderson (Tech)",
  "Emma Wilson (EO)",
  "Mike Davis (EO)"
]

const parameterTemplates = [
  { parameter: "pH Level", unit: "pH", standardValue: "6.5-8.5" },
  { parameter: "Dissolved Oxygen", unit: "mg/L", standardValue: ">5.0" },
  { parameter: "Temperature", unit: "°C", standardValue: "15-30" },
  { parameter: "Turbidity", unit: "NTU", standardValue: "<5.0" },
  { parameter: "Total Suspended Solids", unit: "mg/L", standardValue: "<30" },
  { parameter: "Biochemical Oxygen Demand", unit: "mg/L", standardValue: "<20" },
  { parameter: "Chemical Oxygen Demand", unit: "mg/L", standardValue: "<100" },
  { parameter: "Ammonia Nitrogen", unit: "mg/L", standardValue: "<1.0" }
]

interface FormBuilderCreateProps {
  onNavigateBack: () => void
  onPreview: (formData: FormBuilderData) => void
  templateId?: string
}

export function FormBuilderCreate({ onNavigateBack, onPreview, templateId }: FormBuilderCreateProps) {
  const [formData, setFormData] = useState<FormBuilderData>({
    formId: `FT-${String(Date.now()).slice(-3)}`,
    title: "",
    description: "",
    department: "",
    assignedTo: "",
    deadline: "",
    parameters: [
      {
        id: "1",
        parameter: "pH Level",
        unit: "pH",
        standardValue: "6.5-8.5",
        measuredValue: "",
        remarks: ""
      },
      {
        id: "2", 
        parameter: "Dissolved Oxygen",
        unit: "mg/L",
        standardValue: ">5.0",
        measuredValue: "",
        remarks: ""
      },
      {
        id: "3",
        parameter: "Temperature", 
        unit: "°C",
        standardValue: "15-30",
        measuredValue: "",
        remarks: ""
      },
      {
        id: "4",
        parameter: "Turbidity",
        unit: "NTU", 
        standardValue: "<5.0",
        measuredValue: "",
        remarks: ""
      }
    ]
  })
  
  const [isModified, setIsModified] = useState(false)

  const handleInputChange = (field: keyof Omit<FormBuilderData, 'parameters'>, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
    setIsModified(true)
  }

  const addRow = () => {
    const newParameter: FormParameter = {
      id: Date.now().toString(),
      parameter: "",
      unit: "",
      standardValue: "",
      measuredValue: "",
      remarks: ""
    }
    setFormData(prev => ({
      ...prev,
      parameters: [...prev.parameters, newParameter]
    }))
    setIsModified(true)
    toast.success("New row added to table")
  }

  const removeRow = (id: string) => {
    if (formData.parameters.length <= 1) {
      toast.error("Template must have at least one parameter")
      return
    }
    
    setFormData(prev => ({
      ...prev,
      parameters: prev.parameters.filter(p => p.id !== id)
    }))
    setIsModified(true)
    toast.success("Row removed from table")
  }

  const updateParameter = (id: string, field: keyof FormParameter, value: string) => {
    setFormData(prev => ({
      ...prev,
      parameters: prev.parameters.map(p => 
        p.id === id ? { ...p, [field]: value } : p
      )
    }))
    setIsModified(true)
  }

  const addParameterFromTemplate = (template: typeof parameterTemplates[0]) => {
    const newParameter: FormParameter = {
      id: Date.now().toString(),
      parameter: template.parameter,
      unit: template.unit,
      standardValue: template.standardValue,
      measuredValue: "",
      remarks: ""
    }
    setFormData(prev => ({
      ...prev,
      parameters: [...prev.parameters, newParameter]
    }))
    setIsModified(true)
    toast.success(`Added ${template.parameter} parameter`)
  }

  const handlePreview = () => {
    if (!formData.title.trim()) {
      toast.error("Please enter a template title to preview")
      return
    }
    
    if (formData.parameters.filter(p => p.parameter.trim()).length === 0) {
      toast.error("Please add at least one parameter with a name")
      return
    }

    onPreview(formData)
    toast.info("Switching to preview mode")
  }

  const handleSaveTemplate = () => {
    // Validation
    if (!formData.title.trim()) {
      toast.error("Please enter a template title")
      return
    }
    if (!formData.department) {
      toast.error("Please select a department")
      return
    }
    if (formData.parameters.length === 0) {
      toast.error("Please add at least one parameter")
      return
    }

    // Check if all parameters have required fields
    const invalidParams = formData.parameters.filter(p => !p.parameter.trim())
    if (invalidParams.length > 0) {
      toast.error("Please fill in parameter name for all parameters")
      return
    }

    // Simulate save
    const action = templateId ? "updated" : "created"
    toast.success(`Template "${formData.title}" ${action} successfully!`)
    
    // Navigate back after a delay
    setTimeout(() => {
      onNavigateBack()
    }, 1500)
  }

  const pageTitle = templateId ? "Edit Template" : "Create New Template"
  const pageDescription = templateId ? "Modify your environmental monitoring form template" : "Design your environmental monitoring form template"

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={onNavigateBack}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Templates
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
          <Button onClick={handleSaveTemplate}>
            <Save className="mr-2 h-4 w-4" />
            Save Template
          </Button>
        </div>
      </div>

      {/* Template Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Settings className="mr-2 h-5 w-5" />
            Template Configuration
          </CardTitle>
          <CardDescription>Configure the basic template settings and metadata</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Template Title *</Label>
              <Input
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                placeholder="e.g., Water Quality Monitoring Template"
              />
            </div>
            <div className="space-y-2">
              <Label>Template ID</Label>
              <Input
                value={formData.formId}
                onChange={(e) => handleInputChange('formId', e.target.value)}
                placeholder="FT-001"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Describe the purpose and scope of this template..."
              rows={3}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Primary Department *</Label>
              <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select department" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map(dept => (
                    <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Default Assignee</Label>
              <Select value={formData.assignedTo} onValueChange={(value) => handleInputChange('assignedTo', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select default assignee" />
                </SelectTrigger>
                <SelectContent>
                  {assignees.map(assignee => (
                    <SelectItem key={assignee} value={assignee}>{assignee}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Default Deadline (Days)</Label>
              <Input
                type="number"
                value={formData.deadline}
                onChange={(e) => handleInputChange('deadline', e.target.value)}
                placeholder="e.g., 7"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Parameters Structure */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center">
                <Columns className="mr-2 h-5 w-5" />
                Parameters Structure
              </CardTitle>
              <CardDescription>Design the environmental parameters for this template</CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={addRow}>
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
              {parameterTemplates.map((template, index) => (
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

          {/* Parameters Table */}
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="w-[200px]">Parameter Name *</TableHead>
                  <TableHead className="w-[100px]">Unit</TableHead>
                  <TableHead className="w-[150px]">Standard Value</TableHead>
                  <TableHead className="w-[150px]">Default Measured</TableHead>
                  <TableHead className="w-[200px]">Default Remarks</TableHead>
                  <TableHead className="w-[80px] text-center">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {formData.parameters.map((param, index) => (
                  <TableRow key={param.id}>
                    <TableCell>
                      <Input
                        value={param.parameter}
                        onChange={(e) => updateParameter(param.id, 'parameter', e.target.value)}
                        placeholder="Parameter name"
                        className="border-0 bg-transparent focus:bg-white focus:border"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        value={param.unit}
                        onChange={(e) => updateParameter(param.id, 'unit', e.target.value)}
                        placeholder="Unit"
                        className="border-0 bg-transparent focus:bg-white focus:border"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        value={param.standardValue}
                        onChange={(e) => updateParameter(param.id, 'standardValue', e.target.value)}
                        placeholder="Standard"
                        className="border-0 bg-transparent focus:bg-white focus:border"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        value={param.measuredValue}
                        onChange={(e) => updateParameter(param.id, 'measuredValue', e.target.value)}
                        placeholder="Default value"
                        className="border-0 bg-transparent focus:bg-white focus:border"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        value={param.remarks}
                        onChange={(e) => updateParameter(param.id, 'remarks', e.target.value)}
                        placeholder="Default remarks"
                        className="border-0 bg-transparent focus:bg-white focus:border"
                      />
                    </TableCell>
                    <TableCell className="text-center">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => removeRow(param.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        disabled={formData.parameters.length <= 1}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {formData.parameters.length === 0 && (
            <div className="text-center py-12 text-muted-foreground border rounded-lg">
              <FileText className="mx-auto h-12 w-12 mb-4 opacity-50" />
              <p>No parameters added yet</p>
              <p className="text-sm">Click "Add Row" or use quick templates above</p>
            </div>
          )}

          <div className="flex justify-between items-center mt-4 pt-4 border-t">
            <div className="text-sm text-muted-foreground">
              {formData.parameters.length} parameter{formData.parameters.length !== 1 ? 's' : ''} configured
            </div>
            <Button variant="outline" onClick={addRow}>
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
            Preview Template
          </Button>
          <Button onClick={handleSaveTemplate}>
            <Save className="mr-2 h-4 w-4" />
            Save Template
          </Button>
        </div>
      </div>
    </div>
  )
}
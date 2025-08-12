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
  Edit,
  ArrowLeft,
  Settings,
  Columns,
  MoreHorizontal
} from "lucide-react"
import { toast } from "sonner@2.0.3"
import { FormBuilderPreview } from "./FormBuilderPreview"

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

interface FormBuilderProps {
  onNavigateBack: () => void
}

export function FormBuilder({ onNavigateBack }: FormBuilderProps) {
  const [formData, setFormData] = useState<FormBuilderData>({
    formId: `ENV-${String(Date.now()).slice(-3)}`,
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
  
  const [isPreviewMode, setIsPreviewMode] = useState(false)

  const handleInputChange = (field: keyof Omit<FormBuilderData, 'parameters'>, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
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
    toast.success("New row added to table")
  }

  const removeRow = (id: string) => {
    setFormData(prev => ({
      ...prev,
      parameters: prev.parameters.filter(p => p.id !== id)
    }))
    toast.success("Row removed from table")
  }

  const updateParameter = (id: string, field: keyof FormParameter, value: string) => {
    setFormData(prev => ({
      ...prev,
      parameters: prev.parameters.map(p => 
        p.id === id ? { ...p, [field]: value } : p
      )
    }))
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
    toast.success(`Added ${template.parameter} parameter`)
  }

  const handlePreview = () => {
    if (!formData.title.trim()) {
      toast.error("Please enter a form title to preview")
      return
    }
    setIsPreviewMode(true)
    toast.info("Switching to preview mode")
  }

  const handleSave = () => {
    // Validation
    if (!formData.title.trim()) {
      toast.error("Please enter a form title")
      return
    }
    if (!formData.department) {
      toast.error("Please select a department")
      return
    }
    if (!formData.assignedTo) {
      toast.error("Please select an assignee")
      return
    }
    if (!formData.deadline) {
      toast.error("Please set a deadline")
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
    toast.success(`Form ${formData.formId} saved successfully!`)
    
    // Navigate back after a delay
    setTimeout(() => {
      onNavigateBack()
    }, 1500)
  }

  if (isPreviewMode) {
    return (
      <FormBuilderPreview 
        formData={formData}
        onEdit={() => setIsPreviewMode(false)}
        onSave={handleSave}
        onNavigateBack={onNavigateBack}
      />
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={onNavigateBack}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Form Builder</h1>
            <p className="text-muted-foreground">Create and configure environmental monitoring forms</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={handlePreview}>
            <Eye className="mr-2 h-4 w-4" />
            Preview
          </Button>
          <Button onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" />
            Save Form
          </Button>
        </div>
      </div>

      {/* Form Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Settings className="mr-2 h-5 w-5" />
            Form Configuration
          </CardTitle>
          <CardDescription>Configure the basic form settings and metadata</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Form Title *</Label>
              <Input
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                placeholder="Enter form title..."
              />
            </div>
            <div className="space-y-2">
              <Label>Form ID</Label>
              <Input
                value={formData.formId}
                onChange={(e) => handleInputChange('formId', e.target.value)}
                placeholder="ENV-001"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Enter form description..."
              rows={3}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Department *</Label>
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
              <Label>Assigned to *</Label>
              <Select value={formData.assignedTo} onValueChange={(value) => handleInputChange('assignedTo', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select staff member" />
                </SelectTrigger>
                <SelectContent>
                  {assignees.map(assignee => (
                    <SelectItem key={assignee} value={assignee}>{assignee}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Deadline *</Label>
              <Input
                type="date"
                value={formData.deadline}
                onChange={(e) => handleInputChange('deadline', e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Table Structure */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center">
                <Columns className="mr-2 h-5 w-5" />
                Table Structure
              </CardTitle>
              <CardDescription>Design the form table with environmental parameters</CardDescription>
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
            <Label className="text-sm font-medium mb-2 block">Quick Add Templates:</Label>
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
                  <TableHead className="w-[200px]">Parameter</TableHead>
                  <TableHead className="w-[100px]">Unit</TableHead>
                  <TableHead className="w-[150px]">Standard Value</TableHead>
                  <TableHead className="w-[150px]">Measured Value</TableHead>
                  <TableHead className="w-[200px]">Remarks</TableHead>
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
                        placeholder="Measured"
                        className="border-0 bg-transparent focus:bg-white focus:border"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        value={param.remarks}
                        onChange={(e) => updateParameter(param.id, 'remarks', e.target.value)}
                        placeholder="Remarks"
                        className="border-0 bg-transparent focus:bg-white focus:border"
                      />
                    </TableCell>
                    <TableCell className="text-center">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => removeRow(param.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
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
              <Columns className="mx-auto h-12 w-12 mb-4 opacity-50" />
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
              Add Another Row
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
            Preview Form
          </Button>
          <Button onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" />
            Save & Create Form
          </Button>
        </div>
      </div>
    </div>
  )
}
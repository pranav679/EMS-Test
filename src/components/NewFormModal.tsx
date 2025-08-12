import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Textarea } from "./ui/textarea"
import { Label } from "./ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"
import { 
  Plus, 
  Trash2, 
  Save,
  Eye,
  X,
  Calendar,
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

interface NewFormData {
  formId: string
  title: string
  description: string
  department: string
  assignedTo: string
  deadline: string
  status: 'in-progress' | 'submitted' | 'review' | 'overdue'
  parameters: FormParameter[]
}

interface NewFormModalProps {
  isOpen: boolean
  onClose: () => void
  onFormCreated: (form: NewFormData) => void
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

export function NewFormModal({ isOpen, onClose, onFormCreated }: NewFormModalProps) {
  const [formData, setFormData] = useState<NewFormData>({
    formId: `ENV-${String(Date.now()).slice(-3)}`,
    title: "",
    description: "",
    department: "",
    assignedTo: "",
    deadline: "",
    status: "in-progress",
    parameters: []
  })
  
  const [isPreviewMode, setIsPreviewMode] = useState(false)

  const handleInputChange = (field: keyof Omit<NewFormData, 'parameters'>, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const addParameter = () => {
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

  const removeParameter = (id: string) => {
    setFormData(prev => ({
      ...prev,
      parameters: prev.parameters.filter(p => p.id !== id)
    }))
  }

  const updateParameter = (id: string, field: keyof FormParameter, value: string) => {
    setFormData(prev => ({
      ...prev,
      parameters: prev.parameters.map(p => 
        p.id === id ? { ...p, [field]: value } : p
      )
    }))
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
    const invalidParams = formData.parameters.filter(p => !p.parameter.trim() || !p.unit.trim())
    if (invalidParams.length > 0) {
      toast.error("Please fill in parameter name and unit for all parameters")
      return
    }

    onFormCreated(formData)
    
    // Reset form
    setFormData({
      formId: `ENV-${String(Date.now()).slice(-3)}`,
      title: "",
      description: "",
      department: "",
      assignedTo: "",
      deadline: "",
      status: "in-progress",
      parameters: []
    })
    setIsPreviewMode(false)
  }

  const handlePreview = () => {
    if (!formData.title.trim()) {
      toast.error("Please enter a form title to preview")
      return
    }
    setIsPreviewMode(true)
  }

  if (isPreviewMode) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <div>
                <DialogTitle className="text-xl">{formData.title}</DialogTitle>
                <DialogDescription>Form ID: {formData.formId} - Preview Mode</DialogDescription>
              </div>
              <div className="flex items-center space-x-2">
                <Badge className="bg-blue-100 text-blue-800">Draft</Badge>
              </div>
            </div>
          </DialogHeader>

          <Card>
            <CardHeader>
              <CardTitle>Form Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <Label className="text-xs text-muted-foreground">Department</Label>
                  <p>{formData.department || "Not specified"}</p>
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Assigned To</Label>
                  <p>{formData.assignedTo || "Not assigned"}</p>
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Deadline</Label>
                  <p>{formData.deadline ? new Date(formData.deadline).toLocaleDateString() : "Not set"}</p>
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Status</Label>
                  <Badge className="bg-blue-100 text-blue-800 text-xs">In Progress</Badge>
                </div>
              </div>
              {formData.description && (
                <div className="mt-4">
                  <Label className="text-xs text-muted-foreground">Description</Label>
                  <p className="text-sm">{formData.description}</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Parameters ({formData.parameters.length})</CardTitle>
            </CardHeader>
            <CardContent>
              {formData.parameters.length > 0 ? (
                <div className="space-y-4">
                  {formData.parameters.map((param, index) => (
                    <div key={param.id} className="p-4 border rounded-lg">
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                        <div>
                          <Label className="text-xs text-muted-foreground">Parameter</Label>
                          <p>{param.parameter || "Unnamed parameter"}</p>
                        </div>
                        <div>
                          <Label className="text-xs text-muted-foreground">Unit</Label>
                          <p>{param.unit || "No unit"}</p>
                        </div>
                        <div>
                          <Label className="text-xs text-muted-foreground">Standard Value</Label>
                          <p>{param.standardValue || "Not specified"}</p>
                        </div>
                        <div>
                          <Label className="text-xs text-muted-foreground">Measured Value</Label>
                          <p className="text-muted-foreground italic">To be filled</p>
                        </div>
                        <div>
                          <Label className="text-xs text-muted-foreground">Remarks</Label>
                          <p className="text-muted-foreground italic">To be filled</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-8">No parameters added yet</p>
              )}
            </CardContent>
          </Card>

          <div className="flex justify-between pt-4 border-t">
            <Button variant="outline" onClick={() => setIsPreviewMode(false)}>
              Back to Edit
            </Button>
            <div className="space-x-2">
              <Button variant="outline" onClick={onClose}>Cancel</Button>
              <Button onClick={handleSave}>
                <Save className="mr-2 h-4 w-4" />
                Save Form
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-xl">Create New Environmental Form</DialogTitle>
              <DialogDescription>Design and configure your environmental monitoring form</DialogDescription>
            </div>
            <Button variant="outline" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>Configure the form details and assignment</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Form ID *</Label>
                  <Input
                    value={formData.formId}
                    onChange={(e) => handleInputChange('formId', e.target.value)}
                    placeholder="ENV-001"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Form Title *</Label>
                  <Input
                    value={formData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    placeholder="Enter form title"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Describe the purpose and scope of this form"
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
                  <Label>Assigned To *</Label>
                  <Select value={formData.assignedTo} onValueChange={(value) => handleInputChange('assignedTo', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select assignee" />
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

          {/* Parameters Section */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Environmental Parameters</CardTitle>
                  <CardDescription>Add parameters to monitor in this form</CardDescription>
                </div>
                <Button onClick={addParameter} size="sm">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Parameter
                </Button>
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

              {/* Parameters List */}
              {formData.parameters.length > 0 ? (
                <div className="space-y-4">
                  {formData.parameters.map((param, index) => (
                    <div key={param.id} className="p-4 border rounded-lg bg-muted/30">
                      <div className="flex items-center justify-between mb-3">
                        <Badge variant="outline">Parameter {index + 1}</Badge>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => removeParameter(param.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                        <div className="space-y-2">
                          <Label className="text-xs">Parameter Name *</Label>
                          <Input
                            value={param.parameter}
                            onChange={(e) => updateParameter(param.id, 'parameter', e.target.value)}
                            placeholder="e.g., pH Level"
                            size="sm"
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label className="text-xs">Unit *</Label>
                          <Input
                            value={param.unit}
                            onChange={(e) => updateParameter(param.id, 'unit', e.target.value)}
                            placeholder="e.g., pH, mg/L"
                            size="sm"
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label className="text-xs">Standard Value</Label>
                          <Input
                            value={param.standardValue}
                            onChange={(e) => updateParameter(param.id, 'standardValue', e.target.value)}
                            placeholder="e.g., 6.5-8.5"
                            size="sm"
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label className="text-xs">Default Measured Value</Label>
                          <Input
                            value={param.measuredValue}
                            onChange={(e) => updateParameter(param.id, 'measuredValue', e.target.value)}
                            placeholder="Optional"
                            size="sm"
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label className="text-xs">Default Remarks</Label>
                          <Input
                            value={param.remarks}
                            onChange={(e) => updateParameter(param.id, 'remarks', e.target.value)}
                            placeholder="Optional"
                            size="sm"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <FileText className="mx-auto h-12 w-12 mb-4 opacity-50" />
                  <p>No parameters added yet</p>
                  <p className="text-sm">Click "Add Parameter" or use quick templates above</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between pt-6 border-t">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <div className="space-x-2">
            <Button variant="outline" onClick={handlePreview}>
              <Eye className="mr-2 h-4 w-4" />
              Preview
            </Button>
            <Button onClick={handleSave}>
              <Save className="mr-2 h-4 w-4" />
              Save & Create Form
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"
import { Label } from "./ui/label"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table"
import { 
  Edit,
  Save,
  ArrowLeft,
  Eye,
  FileText,
  Calendar,
  User,
  Building2,
  Clock,
  Settings
} from "lucide-react"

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

interface FormBuilderPreviewProps {
  formData: FormBuilderData
  onEdit: () => void
  onSave: () => void
  onNavigateBack: () => void
}

export function FormBuilderPreview({ formData, onEdit, onSave, onNavigateBack }: FormBuilderPreviewProps) {
  const formatDeadline = (days: string) => {
    if (!days) return "Not set"
    return `${days} days from creation`
  }

  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long', 
    day: 'numeric'
  })

  const filledParameters = formData.parameters.filter(p => p.parameter.trim())
  const totalParameters = formData.parameters.length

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
            <h1 className="text-2xl font-bold">Template Preview</h1>
            <p className="text-muted-foreground">Review your environmental monitoring form template</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={onEdit}>
            <Edit className="mr-2 h-4 w-4" />
            Edit Template
          </Button>
          <Button onClick={onSave}>
            <Save className="mr-2 h-4 w-4" />
            Save Template
          </Button>
        </div>
      </div>

      {/* Template Overview Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center">
                <Eye className="mr-2 h-5 w-5" />
                {formData.title || "Untitled Template"}
              </CardTitle>
              <CardDescription>
                {formData.description || "No description provided"}
              </CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline">Template ID: {formData.formId}</Badge>
              <Badge className="bg-blue-100 text-blue-800">Draft Template</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Template Metadata */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 bg-muted/30 rounded-lg">
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">Primary Department</Label>
              <div className="flex items-center">
                <Building2 className="mr-2 h-4 w-4 text-muted-foreground" />
                <span className="text-sm">
                  {formData.department || "Not specified"}
                </span>
              </div>
            </div>
            
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">Default Assignee</Label>
              <div className="flex items-center">
                <User className="mr-2 h-4 w-4 text-muted-foreground" />
                <span className="text-sm">
                  {formData.assignedTo || "Not set"}
                </span>
              </div>
            </div>
            
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">Default Deadline</Label>
              <div className="flex items-center">
                <Clock className="mr-2 h-4 w-4 text-muted-foreground" />
                <span className="text-sm">
                  {formatDeadline(formData.deadline)}
                </span>
              </div>
            </div>
            
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">Template Status</Label>
              <Badge className="bg-yellow-100 text-yellow-800 text-xs">
                Draft
              </Badge>
            </div>
          </div>

          {/* Template Statistics */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center p-3 border rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{totalParameters}</div>
              <div className="text-xs text-muted-foreground">Total Parameters</div>
            </div>
            <div className="text-center p-3 border rounded-lg">
              <div className="text-2xl font-bold text-green-600">{filledParameters.length}</div>
              <div className="text-xs text-muted-foreground">Named Parameters</div>
            </div>
            <div className="text-center p-3 border rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                {totalParameters > 0 ? Math.round((filledParameters.length / totalParameters) * 100) : 0}%
              </div>
              <div className="text-xs text-muted-foreground">Completion</div>
            </div>
          </div>

          {/* Form Structure Preview */}
          <div className="border rounded-lg overflow-hidden">
            <div className="bg-muted/50 px-4 py-3 border-b">
              <h4 className="font-medium flex items-center">
                <Settings className="mr-2 h-4 w-4" />
                Form Structure Preview
              </h4>
              <p className="text-sm text-muted-foreground">
                This is how forms created from this template will appear to users
              </p>
            </div>
            
            {filledParameters.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/30">
                    <TableHead>Parameter</TableHead>
                    <TableHead>Unit</TableHead>
                    <TableHead>Standard Value</TableHead>
                    <TableHead>Measured Value</TableHead>
                    <TableHead>Remarks</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filledParameters.map((param) => (
                    <TableRow key={param.id}>
                      <TableCell className="font-medium">
                        {param.parameter}
                      </TableCell>
                      <TableCell>
                        {param.unit || "-"}
                      </TableCell>
                      <TableCell>
                        {param.standardValue || "-"}
                      </TableCell>
                      <TableCell className="text-muted-foreground italic">
                        {param.measuredValue || "[User will enter value]"}
                      </TableCell>
                      <TableCell className="text-muted-foreground italic">
                        {param.remarks || "[User will enter remarks]"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <FileText className="mx-auto h-12 w-12 mb-4 opacity-50" />
                <p>No parameters configured yet</p>
                <p className="text-sm">Go back to edit mode to add parameters</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Sample Form Instance Preview */}
      <Card className="border-green-200 bg-green-50/30">
        <CardHeader>
          <CardTitle className="flex items-center text-green-800">
            <FileText className="mr-2 h-5 w-5" />
            Sample Form Instance
          </CardTitle>
          <CardDescription className="text-green-700">
            Example of how a form created from this template would look when assigned to a user
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Sample Form Header */}
          <div className="bg-white border rounded-lg p-4 mb-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold">{formData.title || "Sample Form Title"}</h3>
                <p className="text-sm text-muted-foreground">Form ID: ENV-001 (Generated)</p>
              </div>
              <Badge className="bg-blue-100 text-blue-800">In Progress</Badge>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <Label className="text-xs text-muted-foreground">Department</Label>
                <p>{formData.department || "Sample Department"}</p>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Assigned To</Label>
                <p>{formData.assignedTo || "John Doe (Technician)"}</p>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Created</Label>
                <p>{currentDate}</p>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Deadline</Label>
                <p>{formData.deadline ? `${currentDate} + ${formData.deadline} days` : "Not set"}</p>
              </div>
            </div>
          </div>

          {/* Sample Data Table */}
          {filledParameters.length > 0 && (
            <div className="bg-white border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/30">
                    <TableHead>Parameter</TableHead>
                    <TableHead>Unit</TableHead>
                    <TableHead>Standard Value</TableHead>
                    <TableHead>Measured Value</TableHead>
                    <TableHead>Remarks</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filledParameters.slice(0, 3).map((param, index) => (
                    <TableRow key={param.id}>
                      <TableCell className="font-medium">{param.parameter}</TableCell>
                      <TableCell>{param.unit || "-"}</TableCell>
                      <TableCell>{param.standardValue || "-"}</TableCell>
                      <TableCell className="text-green-600">
                        {index === 0 ? "7.2" : index === 1 ? "6.8" : "22"}
                      </TableCell>
                      <TableCell className="text-green-600">
                        {index === 0 ? "Within acceptable range" : index === 1 ? "Good levels" : "Normal temperature"}
                      </TableCell>
                    </TableRow>
                  ))}
                  {filledParameters.length > 3 && (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center text-muted-foreground italic">
                        ... and {filledParameters.length - 3} more parameter{filledParameters.length - 3 !== 1 ? 's' : ''}
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Preview Information */}
      <Card className="border-blue-200 bg-blue-50/50">
        <CardContent className="pt-6">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Eye className="h-4 w-4 text-blue-600" />
            </div>
            <div>
              <h4 className="font-medium text-blue-900">Template Preview Mode</h4>
              <p className="text-sm text-blue-700 mt-1">
                This preview shows how forms created from this template will appear to users. 
                The "Measured Value" and "Remarks" columns will be editable by form users.
                You can still make changes to the template structure and configuration.
              </p>
              <div className="flex items-center space-x-2 mt-3">
                <Button variant="outline" size="sm" onClick={onEdit} className="text-blue-700 border-blue-200">
                  <Edit className="mr-2 h-3 w-3" />
                  Continue Editing
                </Button>
                <Button size="sm" onClick={onSave} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="mr-2 h-3 w-3" />
                  Save Template
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-between items-center pt-6 border-t">
        <Button variant="outline" onClick={onNavigateBack}>
          Cancel & Exit
        </Button>
        <div className="space-x-2">
          <Button variant="outline" onClick={onEdit}>
            <Edit className="mr-2 h-4 w-4" />
            Continue Editing
          </Button>
          <Button onClick={onSave}>
            <Save className="mr-2 h-4 w-4" />
            Save & Finish
          </Button>
        </div>
      </div>
    </div>
  )
}
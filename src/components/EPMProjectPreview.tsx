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
  TreePine,
  Calendar,
  User,
  MapPin,
  DollarSign,
  Settings
} from "lucide-react"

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

interface EPMProjectPreviewProps {
  projectData: ProjectFormData
  onEdit: () => void
  onSave: () => void
  onNavigateBack: () => void
}

export function EPMProjectPreview({ projectData, onEdit, onSave, onNavigateBack }: EPMProjectPreviewProps) {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long', 
    day: 'numeric'
  })

  const filledBasicDetails = projectData.basicDetails.filter(detail => detail.fieldName.trim())
  const filledProjectData = projectData.projectData.filter(data => data.parameter.trim())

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
            <h1 className="text-2xl font-bold">Project Preview</h1>
            <p className="text-muted-foreground">Review your EPM project before creating</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={onEdit}>
            <Edit className="mr-2 h-4 w-4" />
            Edit Project
          </Button>
          <Button onClick={onSave}>
            <Save className="mr-2 h-4 w-4" />
            Create Project
          </Button>
        </div>
      </div>

      {/* Project Overview */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center">
                <TreePine className="mr-2 h-5 w-5" />
                {projectData.projectTitle || "Untitled Project"}
              </CardTitle>
              <CardDescription>
                Environmental Project Monitoring Report
              </CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline">LOA: {projectData.loaNumber}</Badge>
              <Badge className="bg-blue-100 text-blue-800">Draft Project</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Project Metadata */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 bg-muted/30 rounded-lg">
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">Assigned To</Label>
              <div className="flex items-center">
                <User className="mr-2 h-4 w-4 text-muted-foreground" />
                <span className="text-sm">
                  {projectData.assignedTo || "Not assigned"}
                </span>
              </div>
            </div>
            
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">Created Date</Label>
              <div className="flex items-center">
                <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{currentDate}</span>
              </div>
            </div>
            
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">Project Status</Label>
              <Badge className="bg-yellow-100 text-yellow-800 text-xs">
                Draft
              </Badge>
            </div>
            
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">LOA Number</Label>
              <span className="text-sm font-medium">{projectData.loaNumber}</span>
            </div>
          </div>

          {/* Project Statistics */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center p-3 border rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{filledBasicDetails.length}</div>
              <div className="text-xs text-muted-foreground">Basic Details</div>
            </div>
            <div className="text-center p-3 border rounded-lg">
              <div className="text-2xl font-bold text-green-600">{filledProjectData.length}</div>
              <div className="text-xs text-muted-foreground">Data Parameters</div>
            </div>
            <div className="text-center p-3 border rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                {Math.round(((filledBasicDetails.length + filledProjectData.length) / (projectData.basicDetails.length + projectData.projectData.length)) * 100)}%
              </div>
              <div className="text-xs text-muted-foreground">Completion</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Basic Details Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Settings className="mr-2 h-5 w-5" />
            Basic Details
          </CardTitle>
          <CardDescription>
            Project configuration and management information
          </CardDescription>
        </CardHeader>
        <CardContent>
          {filledBasicDetails.length > 0 ? (
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/30">
                    <TableHead>Field Name</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead>Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filledBasicDetails.map((detail) => (
                    <TableRow key={detail.id}>
                      <TableCell className="font-medium">
                        {detail.fieldName}
                      </TableCell>
                      <TableCell>
                        {detail.value || "-"}
                      </TableCell>
                      <TableCell>
                        {detail.notes || "-"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground border rounded-lg">
              <Settings className="mx-auto h-12 w-12 mb-4 opacity-50" />
              <p>No basic details configured yet</p>
              <p className="text-sm">Go back to edit mode to add project details</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Project Data Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <TreePine className="mr-2 h-5 w-5" />
            Environmental Data
          </CardTitle>
          <CardDescription>
            Environmental metrics and measurements for project monitoring
          </CardDescription>
        </CardHeader>
        <CardContent>
          {filledProjectData.length > 0 ? (
            <div className="border rounded-lg overflow-hidden">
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
                  {filledProjectData.map((data) => (
                    <TableRow key={data.id}>
                      <TableCell className="font-medium">
                        {data.parameter}
                      </TableCell>
                      <TableCell>
                        {data.unit || "-"}
                      </TableCell>
                      <TableCell>
                        {data.standardValue || "-"}
                      </TableCell>
                      <TableCell className={data.measuredValue ? "text-green-600" : "text-muted-foreground italic"}>
                        {data.measuredValue || "[To be measured]"}
                      </TableCell>
                      <TableCell className={data.remarks ? "text-green-600" : "text-muted-foreground italic"}>
                        {data.remarks || "[To be noted]"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground border rounded-lg">
              <TreePine className="mx-auto h-12 w-12 mb-4 opacity-50" />
              <p>No environmental parameters configured yet</p>
              <p className="text-sm">Go back to edit mode to add project data</p>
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
              <h4 className="font-medium text-blue-900">Project Preview Mode</h4>
              <p className="text-sm text-blue-700 mt-1">
                This preview shows how your EPM project will appear once created. 
                The measured values and remarks will be updated as the project progresses.
                You can still make changes to the project structure and details.
              </p>
              <div className="flex items-center space-x-2 mt-3">
                <Button variant="outline" size="sm" onClick={onEdit} className="text-blue-700 border-blue-200">
                  <Edit className="mr-2 h-3 w-3" />
                  Continue Editing
                </Button>
                <Button size="sm" onClick={onSave} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="mr-2 h-3 w-3" />
                  Create Project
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
            Create & Finish
          </Button>
        </div>
      </div>
    </div>
  )
}
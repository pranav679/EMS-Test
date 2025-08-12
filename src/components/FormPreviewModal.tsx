import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"
import { Input } from "./ui/input"
import { Textarea } from "./ui/textarea"
import { Label } from "./ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { 
  Eye, 
  Edit, 
  Download,
  Calendar,
  User,
  Building2,
  FileText,
  X
} from "lucide-react"

interface FormData {
  phLevel: string
  dissolvedOxygen: string
  temperature: string
  turbidity: string
  sampleLocation: string
  testingDate: string
  technicianName: string
  additionalNotes: string
}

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

interface FormPreviewModalProps {
  form: EnvironmentalForm
  isOpen: boolean
  onClose: () => void
}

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

export function FormPreviewModal({ form, isOpen, onClose }: FormPreviewModalProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    phLevel: "7.2",
    dissolvedOxygen: "6.5", 
    temperature: "25",
    turbidity: "3.2",
    sampleLocation: "Main Treatment Plant",
    testingDate: "26-06-2024",
    technicianName: "John Anderson",
    additionalNotes: "Sample collected during peak hours"
  })

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleExportPDF = () => {
    // PDF export logic would go here
    console.log("Exporting PDF for form:", form.formId)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-xl">{form.title}</DialogTitle>
              <DialogDescription>
                Form ID: {form.formId}
              </DialogDescription>
            </div>
            <div className="flex items-center space-x-2">
              {getStatusBadge(form.status)}
              <Button variant="outline" size="sm" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </DialogHeader>

        {/* Form Metadata */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Form Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">Department</Label>
                <div className="flex items-center">
                  <Building2 className="mr-2 h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{form.department}</span>
                </div>
              </div>
              
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">Deadline</Label>
                <div className="flex items-center">
                  <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{formatDate(form.deadline)}</span>
                </div>
              </div>
              
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">Assigned to</Label>
                <div className="flex items-center">
                  <User className="mr-2 h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{form.assignedTo}</span>
                </div>
              </div>
              
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">Created by</Label>
                <div className="flex items-center">
                  <User className="mr-2 h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{form.createdBy}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Form Data */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg">Form Data</CardTitle>
              <CardDescription>Environmental monitoring parameters</CardDescription>
            </div>
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditing(!isEditing)}
              >
                <Edit className="mr-2 h-4 w-4" />
                {isEditing ? 'View Mode' : 'Edit'}
              </Button>
              <Button variant="outline" size="sm" onClick={handleExportPDF}>
                <Download className="mr-2 h-4 w-4" />
                Export PDF
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* pH Level */}
              <div className="space-y-2">
                <Label>pH Level *</Label>
                {isEditing ? (
                  <Input
                    value={formData.phLevel}
                    onChange={(e) => handleInputChange('phLevel', e.target.value)}
                    placeholder="Enter pH level"
                  />
                ) : (
                  <div className="p-2 bg-muted rounded border min-h-[40px] flex items-center">
                    {formData.phLevel}
                  </div>
                )}
              </div>

              {/* Dissolved Oxygen */}
              <div className="space-y-2">
                <Label>Dissolved Oxygen (mg/L) *</Label>
                {isEditing ? (
                  <Input
                    value={formData.dissolvedOxygen}
                    onChange={(e) => handleInputChange('dissolvedOxygen', e.target.value)}
                    placeholder="Enter dissolved oxygen level"
                  />
                ) : (
                  <div className="p-2 bg-muted rounded border min-h-[40px] flex items-center">
                    {formData.dissolvedOxygen}
                  </div>
                )}
              </div>

              {/* Temperature */}
              <div className="space-y-2">
                <Label>Temperature (°C) *</Label>
                {isEditing ? (
                  <Input
                    value={formData.temperature}
                    onChange={(e) => handleInputChange('temperature', e.target.value)}
                    placeholder="Enter temperature"
                  />
                ) : (
                  <div className="p-2 bg-muted rounded border min-h-[40px] flex items-center">
                    {formData.temperature}
                  </div>
                )}
              </div>

              {/* Turbidity */}
              <div className="space-y-2">
                <Label>Turbidity (NTU) *</Label>
                {isEditing ? (
                  <Input
                    value={formData.turbidity}
                    onChange={(e) => handleInputChange('turbidity', e.target.value)}
                    placeholder="Enter turbidity level"
                  />
                ) : (
                  <div className="p-2 bg-muted rounded border min-h-[40px] flex items-center">
                    {formData.turbidity}
                  </div>
                )}
              </div>

              {/* Sample Location */}
              <div className="space-y-2">
                <Label>Sample Location</Label>
                {isEditing ? (
                  <Input
                    value={formData.sampleLocation}
                    onChange={(e) => handleInputChange('sampleLocation', e.target.value)}
                    placeholder="Enter sample location"
                  />
                ) : (
                  <div className="p-2 bg-muted rounded border min-h-[40px] flex items-center">
                    {formData.sampleLocation}
                  </div>
                )}
              </div>

              {/* Testing Date */}
              <div className="space-y-2">
                <Label>Testing Date</Label>
                {isEditing ? (
                  <Input
                    value={formData.testingDate}
                    onChange={(e) => handleInputChange('testingDate', e.target.value)}
                    placeholder="DD-MM-YYYY"
                  />
                ) : (
                  <div className="p-2 bg-muted rounded border min-h-[40px] flex items-center">
                    {formData.testingDate}
                  </div>
                )}
              </div>

              {/* Technician Name */}
              <div className="space-y-2">
                <Label>Technician Name *</Label>
                {isEditing ? (
                  <Input
                    value={formData.technicianName}
                    onChange={(e) => handleInputChange('technicianName', e.target.value)}
                    placeholder="Enter technician name"
                  />
                ) : (
                  <div className="p-2 bg-muted rounded border min-h-[40px] flex items-center">
                    {formData.technicianName}
                  </div>
                )}
              </div>

              {/* Additional Notes */}
              <div className="space-y-2">
                <Label>Additional Notes</Label>
                {isEditing ? (
                  <Textarea
                    value={formData.additionalNotes}
                    onChange={(e) => handleInputChange('additionalNotes', e.target.value)}
                    placeholder="Enter additional notes"
                    rows={3}
                  />
                ) : (
                  <div className="p-2 bg-muted rounded border min-h-[80px] flex items-start">
                    {formData.additionalNotes}
                  </div>
                )}
              </div>
            </div>

            {isEditing && (
              <div className="flex justify-end space-x-2 mt-6 pt-4 border-t">
                <Button variant="outline" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsEditing(false)}>
                  Save Changes
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-2 pt-4 border-t">
          <Button variant="outline" onClick={onClose}>
            Close Preview
          </Button>
          <Button variant="outline" onClick={() => setIsEditing(true)}>
            <Edit className="mr-2 h-4 w-4" />
            Edit Form
          </Button>
          <Button onClick={handleExportPDF}>
            <Download className="mr-2 h-4 w-4" />
            Export PDF
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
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
import { Label } from "./ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { 
  Upload, 
  X,
  FileText,
  Calendar,
  Shield
} from "lucide-react"
import { toast } from "sonner@2.0.3"

interface UploadCertificateData {
  name: string
  certificateId: string
  standard: string
  issueDate: string
  renewalDate: string
  file?: File
  status: 'active' | 'expiring-soon' | 'expired'
  daysUntilExpiry: number
}

interface UploadCertificateModalProps {
  isOpen: boolean
  onClose: () => void
  onUploadSuccess: (certificate: UploadCertificateData) => void
}

const isoStandards = [
  "ISO 9001:2015 - Quality Management",
  "ISO 14001:2015 - Environmental Management", 
  "ISO 45001:2018 - Occupational Health & Safety",
  "ISO 50001:2018 - Energy Management",
  "ISO 27001:2013 - Information Security",
  "ISO 22000:2018 - Food Safety Management",
  "ISO 13485:2016 - Medical Devices",
  "ISO/IEC 20000-1:2018 - IT Service Management"
]

export function UploadCertificateModal({ isOpen, onClose, onUploadSuccess }: UploadCertificateModalProps) {
  const [formData, setFormData] = useState<UploadCertificateData>({
    name: "",
    certificateId: "",
    standard: "",
    issueDate: "",
    renewalDate: "",
    status: "active",
    daysUntilExpiry: 0
  })
  
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)

  const handleInputChange = (field: keyof UploadCertificateData, value: string) => {
    setFormData(prev => {
      const updated = { ...prev, [field]: value }
      
      // Calculate days until expiry when renewal date changes
      if (field === 'renewalDate' && value) {
        const renewalDate = new Date(value)
        const today = new Date()
        const timeDiff = renewalDate.getTime() - today.getTime()
        const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24))
        
        updated.daysUntilExpiry = daysDiff
        
        // Auto-set status based on days until expiry
        if (daysDiff < 0) {
          updated.status = 'expired'
        } else if (daysDiff <= 90) {
          updated.status = 'expiring-soon'
        } else {
          updated.status = 'active'
        }
      }
      
      return updated
    })
  }

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      // Validate file type
      const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg']
      if (!allowedTypes.includes(file.type)) {
        toast.error("Please upload a PDF, JPG, or PNG file")
        return
      }
      
      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        toast.error("File size must be less than 10MB")
        return
      }
      
      setSelectedFile(file)
      toast.success(`File "${file.name}" selected successfully`)
    }
  }

  const handleUpload = async () => {
    // Validation
    if (!formData.name.trim()) {
      toast.error("Please enter a certificate name")
      return
    }
    if (!formData.standard) {
      toast.error("Please select an ISO standard")
      return
    }
    if (!formData.issueDate) {
      toast.error("Please enter the issue date")
      return
    }
    if (!formData.renewalDate) {
      toast.error("Please enter the renewal date")
      return
    }
    if (!selectedFile) {
      toast.error("Please select a certificate file")
      return
    }

    // Validate dates
    const issueDate = new Date(formData.issueDate)
    const renewalDate = new Date(formData.renewalDate)
    
    if (renewalDate <= issueDate) {
      toast.error("Renewal date must be after issue date")
      return
    }

    setIsUploading(true)
    
    try {
      // Simulate upload delay
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Generate certificate ID if not provided
      const certificateId = formData.certificateId || 
        `${formData.standard.split(':')[0].replace(/\s/g, '-')}-${new Date().getFullYear()}`
      
      const uploadedCertificate: UploadCertificateData = {
        ...formData,
        certificateId,
        file: selectedFile
      }
      
      onUploadSuccess(uploadedCertificate)
      toast.success(`Certificate "${formData.name}" uploaded successfully!`)
      
      // Reset form
      setFormData({
        name: "",
        certificateId: "",
        standard: "",
        issueDate: "",
        renewalDate: "",
        status: "active",
        daysUntilExpiry: 0
      })
      setSelectedFile(null)
      
    } catch (error) {
      toast.error("Failed to upload certificate. Please try again.")
    } finally {
      setIsUploading(false)
    }
  }

  const getStatusDisplay = () => {
    if (!formData.renewalDate) return null
    
    const { status, daysUntilExpiry } = formData
    
    switch (status) {
      case 'active':
        return <span className="text-green-600">Valid for {daysUntilExpiry} days</span>
      case 'expiring-soon':
        return <span className="text-yellow-600">Expires in {daysUntilExpiry} days</span>
      case 'expired':
        return <span className="text-red-600">Expired {Math.abs(daysUntilExpiry)} days ago</span>
      default:
        return null
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-blue-600" />
              <div>
                <DialogTitle className="text-xl">Upload New ISO Certificate</DialogTitle>
                <DialogDescription>Add a new ISO certificate to your management system</DialogDescription>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Certificate Information */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Certificate Name *</Label>
              <Input
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="e.g., ISO 14001:2015 Environmental Management"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>ISO Standard *</Label>
                <Select value={formData.standard} onValueChange={(value) => handleInputChange('standard', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select ISO standard" />
                  </SelectTrigger>
                  <SelectContent>
                    {isoStandards.map(standard => (
                      <SelectItem key={standard} value={standard}>{standard}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Certificate ID</Label>
                <Input
                  value={formData.certificateId}
                  onChange={(e) => handleInputChange('certificateId', e.target.value)}
                  placeholder="Auto-generated if empty"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Issue Date *</Label>
                <Input
                  type="date"
                  value={formData.issueDate}
                  onChange={(e) => handleInputChange('issueDate', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label>Renewal Date *</Label>
                <Input
                  type="date"
                  value={formData.renewalDate}
                  onChange={(e) => handleInputChange('renewalDate', e.target.value)}
                />
                {getStatusDisplay() && (
                  <p className="text-sm">{getStatusDisplay()}</p>
                )}
              </div>
            </div>
          </div>

          {/* File Upload */}
          <div className="space-y-4">
            <Label>Certificate File * (PDF, JPG, PNG - Max 10MB)</Label>
            <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6">
              <div className="text-center">
                {selectedFile ? (
                  <div className="flex items-center justify-center space-x-2">
                    <FileText className="h-8 w-8 text-blue-500" />
                    <div>
                      <p className="font-medium">{selectedFile.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                ) : (
                  <div>
                    <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                    <p className="text-muted-foreground mb-2">Click to upload or drag and drop</p>
                    <p className="text-sm text-muted-foreground">PDF, JPG, PNG up to 10MB</p>
                  </div>
                )}
                
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileSelect}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Information Box */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start space-x-2">
              <Shield className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium text-blue-900">Upload Guidelines</h4>
                <ul className="text-sm text-blue-700 mt-1 space-y-1">
                  <li>• Ensure all certificate details are clearly visible</li>
                  <li>• Upload only official ISO certificates</li>
                  <li>• System will automatically track renewal dates</li>
                  <li>• Notifications will be sent 90 days before expiry</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between pt-6 border-t">
          <Button variant="outline" onClick={onClose} disabled={isUploading}>
            Cancel
          </Button>
          <Button onClick={handleUpload} disabled={isUploading}>
            {isUploading ? (
              <>
                <Upload className="mr-2 h-4 w-4 animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Upload className="mr-2 h-4 w-4" />
                Upload Certificate
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
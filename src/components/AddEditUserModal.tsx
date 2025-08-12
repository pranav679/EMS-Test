import { useState, useEffect } from "react"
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
import { Textarea } from "./ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { Checkbox } from "./ui/checkbox"
import { ScrollArea } from "./ui/scroll-area"
import { 
  X,
  User,
  Save,
  Mail,
  Phone,
  Building2,
  Shield,
  Settings
} from "lucide-react"
import { toast } from "sonner@2.0.3"

interface User {
  id: string
  fullName: string
  email: string
  phone: string
  joinDate: string
  role: string
  department: string
  status: 'active' | 'inactive' | 'pending'
  profileComplete: number
  lastLogin: string
  loginCount: number
  twoFAEnabled: boolean
  permissions: string[]
  notes: string
}

interface AddEditUserModalProps {
  user?: User | null
  isOpen: boolean
  onClose: () => void
  onSave: (userData: Partial<User>) => void
}

const departments = ["Manufacturing", "Electrical", "Operations", "Safety", "Water Quality", "Air Quality", "Waste Management"]
const roles = ["WPO", "SSE", "HSE", "Staff", "EO", "NSE"]
const statuses = ["active", "inactive", "pending"]

const availablePermissions = [
  { id: "view-forms", label: "View Forms", description: "Can view environmental forms" },
  { id: "create-forms", label: "Create Forms", description: "Can create new forms" },
  { id: "edit-forms", label: "Edit Forms", description: "Can edit existing forms" },
  { id: "delete-forms", label: "Delete Forms", description: "Can delete forms" },
  { id: "view-reports", label: "View Reports", description: "Can view reports" },
  { id: "edit-reports", label: "Edit Reports", description: "Can edit reports" },
  { id: "create-reports", label: "Create Reports", description: "Can create reports" },
  { id: "view-analytics", label: "View Analytics", description: "Can view analytics dashboard" },
  { id: "manage-users", label: "Manage Users", description: "Can manage user accounts" },
  { id: "iso-management", label: "ISO Management", description: "Can manage ISO certificates" },
  { id: "system-settings", label: "System Settings", description: "Can access system settings" }
]

export function AddEditUserModal({ user, isOpen, onClose, onSave }: AddEditUserModalProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    department: "",
    role: "",
    status: "active" as const,
    permissions: [] as string[],
    notes: ""
  })

  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (user) {
      setFormData({
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        department: user.department,
        role: user.role,
        status: user.status,
        permissions: user.permissions,
        notes: user.notes
      })
    } else {
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        department: "",
        role: "",
        status: "active",
        permissions: [],
        notes: ""
      })
    }
  }, [user])

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handlePermissionChange = (permissionId: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      permissions: checked 
        ? [...prev.permissions, permissionId]
        : prev.permissions.filter(p => p !== permissionId)
    }))
  }

  const handleSubmit = async () => {
    // Validation
    if (!formData.fullName.trim()) {
      toast.error("Please enter a full name")
      return
    }
    if (!formData.email.trim()) {
      toast.error("Please enter an email address")
      return
    }
    if (!formData.email.includes('@')) {
      toast.error("Please enter a valid email address")
      return
    }
    if (!formData.phone.trim()) {
      toast.error("Please enter a phone number")
      return
    }
    if (!formData.department) {
      toast.error("Please select a department")
      return
    }
    if (!formData.role) {
      toast.error("Please select a role")
      return
    }
    if (formData.permissions.length === 0) {
      toast.error("Please select at least one permission")
      return
    }

    setIsLoading(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      onSave(formData)
      onClose()
    } catch (error) {
      toast.error("Failed to save user. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancel = () => {
    onClose()
  }

  const selectAllPermissions = () => {
    setFormData(prev => ({
      ...prev,
      permissions: availablePermissions.map(p => p.id)
    }))
  }

  const clearAllPermissions = () => {
    setFormData(prev => ({
      ...prev,
      permissions: []
    }))
  }

  const title = user ? "Edit User" : "Add New User"
  const description = user ? "Update user information and permissions" : "Create a new user account"

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-xl">{title}</DialogTitle>
              <DialogDescription>{description}</DialogDescription>
            </div>
            <Button variant="outline" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 pb-2 border-b">
              <User className="h-5 w-5" />
              <h3 className="font-medium">Basic Information</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Full Name *</Label>
                <Input
                  value={formData.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  placeholder="Enter full name"
                />
              </div>
              <div className="space-y-2">
                <Label>Email Address *</Label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="Enter email address"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Phone Number *</Label>
              <Input
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                placeholder="Enter phone number"
              />
            </div>
          </div>

          {/* Role & Department */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 pb-2 border-b">
              <Building2 className="h-5 w-5" />
              <h3 className="font-medium">Role & Department</h3>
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
                <Label>Role *</Label>
                <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map(role => (
                      <SelectItem key={role} value={role}>{role}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Status *</Label>
                <Select value={formData.status} onValueChange={(value) => handleInputChange('status', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {statuses.map(status => (
                      <SelectItem key={status} value={status}>
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Permissions */}
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b">
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5" />
                <h3 className="font-medium">Permissions</h3>
              </div>
              <div className="flex items-center space-x-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={selectAllPermissions}
                  type="button"
                >
                  Select All
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={clearAllPermissions}
                  type="button"
                >
                  Clear All
                </Button>
              </div>
            </div>
            
            <ScrollArea className="h-48 w-full border rounded-md p-4">
              <div className="space-y-3">
                {availablePermissions.map((permission) => (
                  <div key={permission.id} className="flex items-start space-x-3">
                    <Checkbox
                      id={permission.id}
                      checked={formData.permissions.includes(permission.id)}
                      onCheckedChange={(checked) => handlePermissionChange(permission.id, !!checked)}
                    />
                    <div className="flex-1">
                      <label 
                        htmlFor={permission.id}
                        className="text-sm font-medium cursor-pointer"
                      >
                        {permission.label}
                      </label>
                      <p className="text-xs text-muted-foreground">
                        {permission.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            
            <div className="text-sm text-muted-foreground">
              {formData.permissions.length} permission{formData.permissions.length !== 1 ? 's' : ''} selected
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 pb-2 border-b">
              <Settings className="h-5 w-5" />
              <h3 className="font-medium">Additional Notes</h3>
            </div>
            
            <div className="space-y-2">
              <Label>Notes</Label>
              <Textarea
                value={formData.notes}
                onChange={(e) => handleInputChange('notes', e.target.value)}
                placeholder="Enter any additional notes or context about this user..."
                rows={3}
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between pt-6 border-t">
          <Button variant="outline" onClick={handleCancel} disabled={isLoading}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={isLoading}>
            {isLoading ? (
              <>
                <Settings className="mr-2 h-4 w-4 animate-spin" />
                {user ? "Updating..." : "Creating..."}
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                {user ? "Update User" : "Create User"}
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
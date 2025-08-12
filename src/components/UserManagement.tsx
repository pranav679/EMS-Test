import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"
import { Input } from "./ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { Checkbox } from "./ui/checkbox"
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
  Search, 
  Filter,
  Users,
  UserCheck,
  UserX,
  Shield,
  Eye,
  Edit,
  Trash2,
  Clock,
  Activity
} from "lucide-react"
import { toast } from "sonner@2.0.3"
import { UserDetailModal } from "./UserDetailModal"
import { AddEditUserModal } from "./AddEditUserModal"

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

const mockUsers: User[] = [
  {
    id: "1",
    fullName: "John Smith",
    email: "john.smith@company.com",
    phone: "+1-555-0101",
    joinDate: "2023-01-15",
    role: "WPO",
    department: "Manufacturing",
    status: "active",
    profileComplete: 100,
    lastLogin: "2024-06-30 10:30 AM",
    loginCount: 245,
    twoFAEnabled: true,
    permissions: ["View Forms", "Edit Forms", "Create Reports", "Manage Users"],
    notes: "Senior environmental specialist with 8+ years experience"
  },
  {
    id: "2",
    fullName: "Sarah Johnson",
    email: "sarah.johnson@company.com",
    phone: "+1-555-0102",
    joinDate: "2023-03-22",
    role: "SSE",
    department: "Manufacturing",
    status: "active",
    profileComplete: 95,
    lastLogin: "2024-06-29 02:15 PM",
    loginCount: 189,
    twoFAEnabled: true,
    permissions: ["View Forms", "Edit Forms", "Create Reports"],
    notes: "Excellent track record in environmental compliance"
  },
  {
    id: "3",
    fullName: "Mike Davis",
    email: "mike.davis@company.com",
    phone: "+1-555-0103",
    joinDate: "2023-07-10",
    role: "HSE",
    department: "Manufacturing",
    status: "active",
    profileComplete: 90,
    lastLogin: "2024-06-28 11:45 AM",
    loginCount: 156,
    twoFAEnabled: false,
    permissions: ["View Forms", "Edit Forms"],
    notes: "Health and Safety focused with strong analytical skills"
  },
  {
    id: "4",
    fullName: "Tom Wilson",
    email: "tom.wilson@company.com",
    phone: "+1-555-0104",
    joinDate: "2024-01-08",
    role: "Staff",
    department: "Manufacturing",
    status: "inactive",
    profileComplete: 75,
    lastLogin: "2024-06-25 09:20 AM",
    loginCount: 67,
    twoFAEnabled: false,
    permissions: ["View Forms"],
    notes: "New team member, currently in training phase"
  },
  {
    id: "5",
    fullName: "Emma Wilson",
    email: "emma.wilson@company.com",
    phone: "+1-555-0105",
    joinDate: "2024-02-15",
    role: "EO",
    department: "Electrical",
    status: "active",
    profileComplete: 92,
    lastLogin: "2024-06-30 03:45 PM",
    loginCount: 98,
    twoFAEnabled: true,
    permissions: ["View Forms", "Edit Forms", "View Analytics"],
    notes: "Electrical systems specialist with environmental focus"
  }
]

const departments = ["All Departments", "Manufacturing", "Electrical", "Operations", "Safety", "Water Quality", "Air Quality"]
const roles = ["All Roles", "WPO", "SSE", "HSE", "Staff", "EO", "NSE"]
const statuses = ["All Statuses", "active", "inactive", "pending"]

export function UserManagement() {
  const [users, setUsers] = useState<User[]>(mockUsers)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedUsers, setSelectedUsers] = useState<string[]>([])
  const [departmentFilter, setDepartmentFilter] = useState("All Departments")
  const [roleFilter, setRoleFilter] = useState("All Roles")
  const [statusFilter, setStatusFilter] = useState("All Statuses")
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [isAddEditModalOpen, setIsAddEditModalOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [editingUser, setEditingUser] = useState<User | null>(null)

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.phone.includes(searchTerm)
    const matchesDepartment = departmentFilter === "All Departments" || user.department === departmentFilter
    const matchesRole = roleFilter === "All Roles" || user.role === roleFilter
    const matchesStatus = statusFilter === "All Statuses" || user.status === statusFilter
    
    return matchesSearch && matchesDepartment && matchesRole && matchesStatus
  })

  const handleSelectUser = (userId: string, checked: boolean) => {
    if (checked) {
      setSelectedUsers(prev => [...prev, userId])
    } else {
      setSelectedUsers(prev => prev.filter(id => id !== userId))
    }
  }

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedUsers(filteredUsers.map(user => user.id))
    } else {
      setSelectedUsers([])
    }
  }

  const handleViewUser = (user: User) => {
    setSelectedUser(user)
    setIsDetailModalOpen(true)
  }

  const handleEditUser = (user: User) => {
    setEditingUser(user)
    setIsAddEditModalOpen(true)
  }

  const handleAddUser = () => {
    setEditingUser(null)
    setIsAddEditModalOpen(true)
  }

  const handleDeleteUser = (userId: string) => {
    const user = users.find(u => u.id === userId)
    if (user) {
      setUsers(prev => prev.filter(u => u.id !== userId))
      toast.success(`User "${user.fullName}" deleted successfully`)
    }
  }

  const handleBulkDelete = () => {
    if (selectedUsers.length === 0) {
      toast.error("Please select users to delete")
      return
    }
    
    setUsers(prev => prev.filter(u => !selectedUsers.includes(u.id)))
    toast.success(`${selectedUsers.length} user(s) deleted successfully`)
    setSelectedUsers([])
  }

  const handleUserSave = (userData: Partial<User>) => {
    if (editingUser) {
      // Update existing user
      setUsers(prev => prev.map(user => 
        user.id === editingUser.id ? { ...user, ...userData } : user
      ))
      toast.success(`User "${userData.fullName}" updated successfully`)
    } else {
      // Add new user
      const newUser: User = {
        id: Date.now().toString(),
        fullName: userData.fullName || "",
        email: userData.email || "",
        phone: userData.phone || "",
        joinDate: new Date().toISOString().split('T')[0],
        role: userData.role || "Staff",
        department: userData.department || "Manufacturing",
        status: userData.status || "active",
        profileComplete: Math.floor(Math.random() * 30) + 70,
        lastLogin: "Never",
        loginCount: 0,
        twoFAEnabled: false,
        permissions: userData.permissions || ["View Forms"],
        notes: userData.notes || ""
      }
      setUsers(prev => [newUser, ...prev])
      toast.success(`User "${userData.fullName}" created successfully`)
    }
    setIsAddEditModalOpen(false)
    setEditingUser(null)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800">Active</Badge>
      case 'inactive':
        return <Badge className="bg-gray-100 text-gray-800">Inactive</Badge>
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800">Unknown</Badge>
    }
  }

  const getRoleBadge = (role: string) => {
    const roleColors = {
      'WPO': 'bg-purple-100 text-purple-800',
      'SSE': 'bg-blue-100 text-blue-800',
      'HSE': 'bg-green-100 text-green-800',
      'Staff': 'bg-gray-100 text-gray-800',
      'EO': 'bg-orange-100 text-orange-800',
      'NSE': 'bg-red-100 text-red-800'
    }
    return <Badge className={roleColors[role as keyof typeof roleColors] || 'bg-gray-100 text-gray-800'}>{role}</Badge>
  }

  const getProfileCompletion = (completion: number) => {
    const color = completion >= 90 ? 'text-green-600' : completion >= 70 ? 'text-yellow-600' : 'text-red-600'
    return <span className={color}>{completion}% Complete</span>
  }

  // Statistics calculations
  const totalUsers = users.length
  const activeUsers = users.filter(u => u.status === 'active').length
  const inactiveUsers = users.filter(u => u.status === 'inactive').length
  const averageCompletion = Math.round(users.reduce((sum, u) => sum + u.profileComplete, 0) / users.length)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">User Management</h1>
          <p className="text-muted-foreground">Manage users, roles, and permissions across departments</p>
        </div>
        <div className="flex items-center space-x-2">
          {selectedUsers.length > 0 && (
            <Button variant="outline" onClick={handleBulkDelete} className="text-red-600">
              <Trash2 className="mr-2 h-4 w-4" />
              Delete Selected ({selectedUsers.length})
            </Button>
          )}
          <Button onClick={handleAddUser}>
            <Plus className="mr-2 h-4 w-4" />
            Add New User
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{totalUsers}</div>
            <p className="text-xs text-muted-foreground">
              Across all departments
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <UserCheck className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{activeUsers}</div>
            <p className="text-xs text-muted-foreground">
              Currently active
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Inactive Users</CardTitle>
            <UserX className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{inactiveUsers}</div>
            <p className="text-xs text-muted-foreground">
              Need attention
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Profile Completion</CardTitle>
            <Activity className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{averageCompletion}%</div>
            <p className="text-xs text-muted-foreground">
              Profile completeness
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search users by name, email, or phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>
            
            <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {departments.map(dept => (
                  <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {roles.map(role => (
                  <SelectItem key={role} value={role}>{role}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {statuses.map(status => (
                  <SelectItem key={status} value={status}>{status}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="mr-2 h-5 w-5" />
            Users ({filteredUsers.length})
          </CardTitle>
          <CardDescription>Manage user accounts and permissions</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]">
                  <Checkbox
                    checked={selectedUsers.length === filteredUsers.length && filteredUsers.length > 0}
                    onCheckedChange={handleSelectAll}
                  />
                </TableHead>
                <TableHead>User Details</TableHead>
                <TableHead>Role & Department</TableHead>
                <TableHead>Status & Activity</TableHead>
                <TableHead>Profile</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.id} className="hover:bg-muted/50">
                  <TableCell>
                    <Checkbox
                      checked={selectedUsers.includes(user.id)}
                      onCheckedChange={(checked) => handleSelectUser(user.id, !!checked)}
                    />
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{user.fullName}</div>
                      <div className="text-sm text-muted-foreground">{user.email}</div>
                      <div className="text-xs text-muted-foreground">{user.phone}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      {getRoleBadge(user.role)}
                      <div className="text-sm text-muted-foreground">{user.department}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      {getStatusBadge(user.status)}
                      <div className="text-xs text-muted-foreground flex items-center">
                        <Clock className="mr-1 h-3 w-3" />
                        {user.lastLogin}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      {getProfileCompletion(user.profileComplete)}
                      <div className="text-xs text-muted-foreground">
                        {user.loginCount} logins
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewUser(user)}
                        className="hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditUser(user)}
                        className="hover:bg-green-50 hover:text-green-700 hover:border-green-200"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteUser(user.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50 hover:border-red-200"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {filteredUsers.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Users className="mx-auto h-12 w-12 mb-4 opacity-50" />
              <p>No users found matching your criteria</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="border-blue-200 bg-blue-50/50">
        <CardContent className="pt-6">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Shield className="h-4 w-4 text-blue-600" />
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-blue-900">User Management</h4>
              <p className="text-sm text-blue-700 mt-1">
                Centralized panel to manage users, roles & departments. Track login activity, profile completion, and assign permissions effortlessly.
              </p>
              <div className="flex items-center space-x-2 mt-3">
                <Button size="sm" onClick={handleAddUser} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="mr-2 h-3 w-3" />
                  Add User
                </Button>
                <Button variant="outline" size="sm" className="text-blue-700 border-blue-200">
                  <Shield className="mr-2 h-3 w-3" />
                  Manage Roles
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Modals */}
      {selectedUser && (
        <UserDetailModal
          user={selectedUser}
          isOpen={isDetailModalOpen}
          onClose={() => {
            setIsDetailModalOpen(false)
            setSelectedUser(null)
          }}
          onEdit={() => {
            setEditingUser(selectedUser)
            setIsDetailModalOpen(false)
            setIsAddEditModalOpen(true)
          }}
        />
      )}

      <AddEditUserModal
        user={editingUser}
        isOpen={isAddEditModalOpen}
        onClose={() => {
          setIsAddEditModalOpen(false)
          setEditingUser(null)
        }}
        onSave={handleUserSave}
      />
    </div>
  )
}
import * as React from "react"
import { Bell, Search, Calendar, Filter, Download, Plus, Settings, Upload, Users, BarChart3, FileText, LogOut } from "lucide-react"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Badge } from "./ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import { ScrollArea } from "./ui/scroll-area"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./ui/popover"
import { Calendar as CalendarComponent } from "./ui/calendar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { useState } from "react"

interface DashboardHeaderProps {
  currentPage?: string
  onNavigate?: (page: string) => void
  onShowNotifications?: () => void
  onShowProfile?: () => void
  onLogout?: () => void
  user?: {
    name: string
    email: string
    role: string
    department: string
  }
}

const mockNotifications = [
  {
    id: "1",
    type: "urgent",
    title: "7 Forms Overdue",
    message: "Water Quality department has overdue submissions",
    time: "2 hours ago",
    unread: true
  },
  {
    id: "2", 
    type: "warning",
    title: "ISO Certificate Expiring",
    message: "ISO 45001:2018 expires in 89 days",
    time: "1 day ago",
    unread: true
  },
  {
    id: "3",
    type: "info",
    title: "New User Added",
    message: "Emma Wilson has been added to the system",
    time: "2 days ago",
    unread: false
  },
  {
    id: "4",
    type: "success",
    title: "Report Generated",
    message: "Monthly water quality report completed",
    time: "3 days ago",
    unread: false
  }
]

export function DashboardHeader({ 
  currentPage, 
  onNavigate, 
  onShowNotifications, 
  onShowProfile, 
  onLogout,
  user = {
    name: "John Doe",
    email: "john.doe@company.com",
    role: "WPO",
    department: "Manufacturing"
  }
}: DashboardHeaderProps) {
  const [date, setDate] = useState<Date | undefined>(new Date())

  const getPageInfo = () => {
    switch (currentPage) {
      case 'forms':
        return {
          title: "Environmental Forms",
          description: "Manage and track environmental monitoring forms",
          showFormBuilder: true,
          showUpload: false,
          showAddUser: false,
          showReports: false
        }
      case 'form-builder':
        return {
          title: "Form Builder", 
          description: "Create and manage environmental form templates",
          showFormBuilder: false,
          showUpload: false,
          showAddUser: false,
          showReports: false
        }
      case 'iso-management':
        return {
          title: "ISO Certificate Management", 
          description: "Manage and track ISO certifications with renewal notifications",
          showFormBuilder: false,
          showUpload: true,
          showAddUser: false,
          showReports: false
        }
      case 'projects':
        return {
          title: "EPM Project Management", 
          description: "Manage environmental project monitoring and reporting",
          showFormBuilder: false,
          showUpload: false,
          showAddUser: false,
          showReports: false
        }
      case 'users':
        return {
          title: "User Management", 
          description: "Manage users, roles, and permissions across departments",
          showFormBuilder: false,
          showUpload: false,
          showAddUser: true,
          showReports: false
        }
      case 'reports':
        return {
          title: "Reports & Analytics", 
          description: "Comprehensive environmental monitoring reports and data analytics",
          showFormBuilder: false,
          showUpload: false,
          showAddUser: false,
          showReports: true
        }
      case 'notifications':
        return {
          title: "Notification Center", 
          description: "Manage all your system notifications and alerts",
          showFormBuilder: false,
          showUpload: false,
          showAddUser: false,
          showReports: false
        }
      case 'profile':
        return {
          title: "User Profile", 
          description: "Manage your account settings and preferences",
          showFormBuilder: false,
          showUpload: false,
          showAddUser: false,
          showReports: false
        }
      case 'dashboard':
      default:
        return {
          title: "EMS Dashboard",
          description: `Welcome back, ${user.name}`,
          showFormBuilder: true,
          showUpload: false,
          showAddUser: false,
          showReports: false
        }
    }
  }

  const { title, description, showFormBuilder, showUpload, showAddUser, showReports } = getPageInfo()

  const unreadCount = mockNotifications.filter(n => n.unread).length

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'urgent':
        return <div className="w-2 h-2 bg-red-500 rounded-full"></div>
      case 'warning':
        return <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
      case 'info':
        return <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
      case 'success':
        return <div className="w-2 h-2 bg-green-500 rounded-full"></div>
      default:
        return <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
    }
  }

  const getRoleBadgeColor = (role: string) => {
    const roleColors = {
      'WPO': 'bg-purple-100 text-purple-800',
      'SSE': 'bg-blue-100 text-blue-800',
      'HSE': 'bg-green-100 text-green-800',
      'Staff': 'bg-gray-100 text-gray-800',
      'EO': 'bg-orange-100 text-orange-800',
      'NSE': 'bg-red-100 text-red-800'
    }
    return roleColors[role as keyof typeof roleColors] || 'bg-gray-100 text-gray-800'
  }

  const getUserInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n.charAt(0).toUpperCase())
      .join('')
      .substring(0, 2)
  }

  return (
    <header className="flex items-center justify-between p-4 bg-background border-b">
      <div className="flex items-center space-x-4">
        <div>
          <h1 className="text-2xl font-bold">{title}</h1>
          <p className="text-muted-foreground">{description}</p>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={
              currentPage === 'form-builder' ? "Search templates..." : 
              currentPage === 'iso-management' ? "Search certificates..." : 
              currentPage === 'projects' ? "Search projects..." :
              currentPage === 'users' ? "Search users..." :
              currentPage === 'reports' ? "Search reports..." :
              currentPage === 'notifications' ? "Search notifications..." :
              "Search forms, reports..."
            }
            className="pl-8 w-64"
          />
        </div>

        {/* Date Filter */}
        <Select defaultValue="7days">
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="today">Today</SelectItem>
            <SelectItem value="7days">Last 7 Days</SelectItem>
            <SelectItem value="30days">Last 30 Days</SelectItem>
            <SelectItem value="90days">Last 90 Days</SelectItem>
            <SelectItem value="custom">Custom Range</SelectItem>
          </SelectContent>
        </Select>

        {/* Quick Actions */}
        {showFormBuilder && (
          <Button 
            size="sm" 
            className="hidden md:flex"
            onClick={() => onNavigate?.('form-builder')}
          >
            <Plus className="mr-2 h-4 w-4" />
            Form Builder
          </Button>
        )}

        {showUpload && (
          <Button 
            size="sm" 
            className="hidden md:flex"
            onClick={() => {/* This will be handled by the ISO page upload modal */}}
          >
            <Upload className="mr-2 h-4 w-4" />
            Upload Certificate
          </Button>
        )}

        {showAddUser && (
          <Button 
            size="sm" 
            className="hidden md:flex"
            onClick={() => {/* This will be handled by the User Management page */}}
          >
            <Users className="mr-2 h-4 w-4" />
            Add User
          </Button>
        )}

        {showReports && (
          <Button 
            size="sm" 
            className="hidden md:flex"
            onClick={() => {/* This will be handled by the Reports page */}}
          >
            <FileText className="mr-2 h-4 w-4" />
            Generate Report
          </Button>
        )}

        <Button variant="outline" size="sm" className="hidden md:flex">
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>

        {/* Enhanced Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" className="relative">
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center text-xs bg-red-500 text-white">
                  {unreadCount}
                </Badge>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-96">
            <DropdownMenuLabel className="flex items-center justify-between">
              <span>Notifications</span>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => onNavigate?.('notifications')}
                className="text-xs"
              >
                View All
              </Button>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <ScrollArea className="h-80">
              {mockNotifications.slice(0, 4).map((notification, index) => (
                <DropdownMenuItem key={notification.id} className="flex items-start space-x-3 p-3 cursor-pointer">
                  <div className="flex-shrink-0 mt-1">
                    {getNotificationIcon(notification.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium truncate">{notification.title}</p>
                      <span className="text-xs text-muted-foreground">{notification.time}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{notification.message}</p>
                  </div>
                  {notification.unread && (
                    <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-2"></div>
                  )}
                </DropdownMenuItem>
              ))}
            </ScrollArea>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              onClick={() => onNavigate?.('notifications')}
              className="justify-center text-sm font-medium"
            >
              View All Notifications
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Enhanced User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-8 w-8 rounded-full">
              <Avatar className="h-8 w-8">
                <AvatarImage src="/placeholder-avatar.jpg" alt={user.name} />
                <AvatarFallback>{getUserInitials(user.name)}</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">{user.name}</p>
                <p className="text-xs leading-none text-muted-foreground">
                  {user.email}
                </p>
                <div className="flex items-center space-x-2 mt-1">
                  <Badge className={`${getRoleBadgeColor(user.role)} text-xs`}>{user.role}</Badge>
                  <Badge variant="outline" className="text-xs">{user.department}</Badge>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => onNavigate?.('profile')}>
              <Settings className="mr-2 h-4 w-4" />
              Profile Settings
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onNavigate?.('notifications')}>
              <Bell className="mr-2 h-4 w-4" />
              Notifications
              {unreadCount > 0 && (
                <Badge className="ml-auto bg-red-500 text-white text-xs">
                  {unreadCount}
                </Badge>
              )}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <Users className="mr-2 h-4 w-4" />
              Switch Department
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Download className="mr-2 h-4 w-4" />
              Export Data
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={onLogout} className="text-red-600">
              <LogOut className="mr-2 h-4 w-4" />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
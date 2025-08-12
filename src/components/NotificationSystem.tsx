import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"
import { Input } from "./ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { Checkbox } from "./ui/checkbox"
import { ScrollArea } from "./ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs"
import { 
  Bell, 
  Search, 
  Filter,
  Check,
  X,
  Archive,
  Trash2,
  AlertCircle,
  CheckCircle,
  Info,
  Clock,
  User,
  FileText,
  Shield,
  Settings,
  TreePine,
  Calendar,
  Target,
  Zap
} from "lucide-react"
import { toast } from "sonner@2.0.3"

interface Notification {
  id: string
  type: 'system' | 'form' | 'iso' | 'project' | 'user' | 'deadline' | 'alert'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  title: string
  message: string
  timestamp: string
  read: boolean
  actionRequired: boolean
  actionLabel?: string
  actionUrl?: string
  department?: string
  category?: string
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "deadline",
    priority: "urgent",
    title: "7 Forms Overdue",
    message: "Water Quality department has overdue submissions for environmental monitoring",
    timestamp: "2024-06-30T10:30:00",
    read: false,
    actionRequired: true,
    actionLabel: "View Forms",
    actionUrl: "/forms",
    department: "Water Quality",
    category: "Form Submission"
  },
  {
    id: "2",
    type: "iso",
    priority: "high",
    title: "ISO Certificate Expiring",
    message: "ISO 45001:2018 certificate expires in 89 days - renewal required",
    timestamp: "2024-06-29T14:15:00",
    read: false,
    actionRequired: true,
    actionLabel: "Renew Certificate",
    actionUrl: "/iso-management",
    department: "Quality",
    category: "ISO Management"
  },
  {
    id: "3",
    type: "user",
    priority: "medium",
    title: "New User Added",
    message: "Emma Wilson has been added to the system with EO role",
    timestamp: "2024-06-29T09:20:00",
    read: false,
    actionRequired: false,
    department: "HR",
    category: "User Management"
  },
  {
    id: "4",
    type: "project",
    priority: "medium",
    title: "Project Update",
    message: "Water Treatment Plant Upgrade project is 65% complete",
    timestamp: "2024-06-28T16:45:00",
    read: true,
    actionRequired: false,
    department: "Manufacturing",
    category: "Project Status"
  },
  {
    id: "5",
    type: "system",
    priority: "low",
    title: "System Maintenance",
    message: "Scheduled maintenance completed successfully at 2:00 AM",
    timestamp: "2024-06-28T02:00:00",
    read: true,
    actionRequired: false,
    department: "IT",
    category: "System"
  },
  {
    id: "6",
    type: "form",
    priority: "high",
    title: "New Form Submission",
    message: "Air Quality monitoring form submitted by Mike Davis",
    timestamp: "2024-06-27T11:30:00",
    read: false,
    actionRequired: true,
    actionLabel: "Review Form",
    actionUrl: "/forms",
    department: "Manufacturing",
    category: "Form Submission"
  },
  {
    id: "7",
    type: "alert",
    priority: "urgent",
    title: "Compliance Alert",
    message: "pH levels exceeded standard range in monitoring station A",
    timestamp: "2024-06-27T08:15:00",
    read: false,
    actionRequired: true,
    actionLabel: "View Report",
    actionUrl: "/reports",
    department: "Environmental",
    category: "Compliance"
  },
  {
    id: "8",
    type: "deadline",
    priority: "medium",
    title: "Report Due Soon",
    message: "Monthly Environmental Report due in 3 days",
    timestamp: "2024-06-26T13:20:00",
    read: true,
    actionRequired: false,
    department: "Environmental",
    category: "Reporting"
  }
]

const notificationTypes = ["All Types", "system", "form", "iso", "project", "user", "deadline", "alert"]
const priorities = ["All Priorities", "low", "medium", "high", "urgent"]
const departments = ["All Departments", "Water Quality", "Quality", "HR", "Manufacturing", "IT", "Environmental"]

export function NotificationSystem() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications)
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState("All Types")
  const [priorityFilter, setPriorityFilter] = useState("All Priorities")
  const [departmentFilter, setDepartmentFilter] = useState("All Departments")
  const [showUnreadOnly, setShowUnreadOnly] = useState(false)
  const [selectedNotifications, setSelectedNotifications] = useState<string[]>([])
  const [activeTab, setActiveTab] = useState("all")

  const filteredNotifications = notifications.filter(notification => {
    const matchesSearch = notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         notification.message.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = typeFilter === "All Types" || notification.type === typeFilter
    const matchesPriority = priorityFilter === "All Priorities" || notification.priority === priorityFilter
    const matchesDepartment = departmentFilter === "All Departments" || notification.department === departmentFilter
    const matchesUnread = !showUnreadOnly || !notification.read
    const matchesTab = activeTab === "all" || 
                      (activeTab === "unread" && !notification.read) ||
                      (activeTab === "actions" && notification.actionRequired)
    
    return matchesSearch && matchesType && matchesPriority && matchesDepartment && matchesUnread && matchesTab
  })

  const handleNotificationSelect = (notificationId: string, checked: boolean) => {
    if (checked) {
      setSelectedNotifications(prev => [...prev, notificationId])
    } else {
      setSelectedNotifications(prev => prev.filter(id => id !== notificationId))
    }
  }

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedNotifications(filteredNotifications.map(n => n.id))
    } else {
      setSelectedNotifications([])
    }
  }

  const handleMarkAsRead = (notificationIds: string[]) => {
    setNotifications(prev => prev.map(notification => 
      notificationIds.includes(notification.id) ? { ...notification, read: true } : notification
    ))
    setSelectedNotifications([])
    toast.success(`${notificationIds.length} notification(s) marked as read`)
  }

  const handleMarkAsUnread = (notificationIds: string[]) => {
    setNotifications(prev => prev.map(notification => 
      notificationIds.includes(notification.id) ? { ...notification, read: false } : notification
    ))
    setSelectedNotifications([])
    toast.success(`${notificationIds.length} notification(s) marked as unread`)
  }

  const handleDeleteNotifications = (notificationIds: string[]) => {
    setNotifications(prev => prev.filter(notification => !notificationIds.includes(notification.id)))
    setSelectedNotifications([])
    toast.success(`${notificationIds.length} notification(s) deleted`)
  }

  const handleArchiveNotifications = (notificationIds: string[]) => {
    // In a real app, this would move notifications to an archived state
    handleDeleteNotifications(notificationIds)
    toast.success(`${notificationIds.length} notification(s) archived`)
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'system': return <Settings className="h-4 w-4" />
      case 'form': return <FileText className="h-4 w-4" />
      case 'iso': return <Shield className="h-4 w-4" />
      case 'project': return <TreePine className="h-4 w-4" />
      case 'user': return <User className="h-4 w-4" />
      case 'deadline': return <Clock className="h-4 w-4" />
      case 'alert': return <AlertCircle className="h-4 w-4" />
      default: return <Bell className="h-4 w-4" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800 border-red-200'
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'low': return 'bg-green-100 text-green-800 border-green-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'urgent': return <Zap className="h-3 w-3" />
      case 'high': return <AlertCircle className="h-3 w-3" />
      case 'medium': return <Info className="h-3 w-3" />
      case 'low': return <CheckCircle className="h-3 w-3" />
      default: return <Bell className="h-3 w-3" />
    }
  }

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))
    
    if (diffInMinutes < 60) {
      return `${diffInMinutes}m ago`
    } else if (diffInMinutes < 1440) {
      return `${Math.floor(diffInMinutes / 60)}h ago`
    } else {
      return `${Math.floor(diffInMinutes / 1440)}d ago`
    }
  }

  const unreadCount = notifications.filter(n => !n.read).length
  const actionRequiredCount = notifications.filter(n => n.actionRequired).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Notification Center</h1>
          <p className="text-muted-foreground">Manage all your system notifications and alerts</p>
        </div>
        <div className="flex items-center space-x-2">
          {selectedNotifications.length > 0 && (
            <>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => handleMarkAsRead(selectedNotifications)}
              >
                <Check className="mr-2 h-4 w-4" />
                Mark Read
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => handleArchiveNotifications(selectedNotifications)}
              >
                <Archive className="mr-2 h-4 w-4" />
                Archive
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => handleDeleteNotifications(selectedNotifications)}
                className="text-red-600"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </Button>
            </>
          )}
          <Button variant="outline" onClick={() => handleMarkAsRead(notifications.filter(n => !n.read).map(n => n.id))}>
            <Check className="mr-2 h-4 w-4" />
            Mark All Read
          </Button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Notifications</CardTitle>
            <Bell className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{notifications.length}</div>
            <p className="text-xs text-muted-foreground">All notifications</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Unread</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{unreadCount}</div>
            <p className="text-xs text-muted-foreground">Need attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Action Required</CardTitle>
            <Target className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{actionRequiredCount}</div>
            <p className="text-xs text-muted-foreground">Require action</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Urgent</CardTitle>
            <Zap className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {notifications.filter(n => n.priority === 'urgent').length}
            </div>
            <p className="text-xs text-muted-foreground">Urgent priority</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search notifications..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
            
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {notificationTypes.map(type => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {priorities.map(priority => (
                  <SelectItem key={priority} value={priority}>{priority}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {departments.map(department => (
                  <SelectItem key={department} value={department}>{department}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex items-center space-x-2">
            <Checkbox
              id="unread-only"
              checked={showUnreadOnly}
              onCheckedChange={setShowUnreadOnly}
            />
            <label htmlFor="unread-only" className="text-sm font-medium">
              Show unread only
            </label>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Notifications</CardTitle>
            <div className="flex items-center space-x-2">
              <Checkbox
                checked={selectedNotifications.length === filteredNotifications.length && filteredNotifications.length > 0}
                onCheckedChange={handleSelectAll}
              />
              <span className="text-sm text-muted-foreground">
                {selectedNotifications.length > 0 && `${selectedNotifications.length} selected`}
              </span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="all">All ({notifications.length})</TabsTrigger>
              <TabsTrigger value="unread">Unread ({unreadCount})</TabsTrigger>
              <TabsTrigger value="actions">Actions ({actionRequiredCount})</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="mt-6">
              <ScrollArea className="h-[600px] w-full">
                <div className="space-y-3">
                  {filteredNotifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-4 border rounded-lg ${
                        notification.read ? 'bg-background' : 'bg-blue-50/50 border-blue-200'
                      } hover:bg-muted/50 transition-colors`}
                    >
                      <div className="flex items-start space-x-3">
                        <Checkbox
                          checked={selectedNotifications.includes(notification.id)}
                          onCheckedChange={(checked) => handleNotificationSelect(notification.id, !!checked)}
                        />
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-2">
                            <div className={`p-1 rounded-full ${getPriorityColor(notification.priority)}`}>
                              {getNotificationIcon(notification.type)}
                            </div>
                            <Badge className={`text-xs ${getPriorityColor(notification.priority)}`}>
                              {getPriorityIcon(notification.priority)}
                              <span className="ml-1">{notification.priority}</span>
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {notification.type}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {formatTimestamp(notification.timestamp)}
                            </span>
                            {!notification.read && (
                              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            )}
                          </div>
                          
                          <h4 className="font-medium mb-1">{notification.title}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{notification.message}</p>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              {notification.department && (
                                <Badge variant="outline" className="text-xs">
                                  {notification.department}
                                </Badge>
                              )}
                              {notification.category && (
                                <Badge variant="outline" className="text-xs">
                                  {notification.category}
                                </Badge>
                              )}
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              {notification.actionRequired && notification.actionLabel && (
                                <Button size="sm" className="text-xs">
                                  {notification.actionLabel}
                                </Button>
                              )}
                              {!notification.read && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleMarkAsRead([notification.id])}
                                  className="text-xs"
                                >
                                  Mark Read
                                </Button>
                              )}
                              {notification.read && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleMarkAsUnread([notification.id])}
                                  className="text-xs"
                                >
                                  Mark Unread
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>

              {filteredNotifications.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  <Bell className="mx-auto h-12 w-12 mb-4 opacity-50" />
                  <p>No notifications found matching your criteria</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import { Button } from "./ui/button"
import { Eye, Download, Edit, Clock, CheckCircle, AlertTriangle, User } from "lucide-react"

interface ActivityItem {
  id: string
  type: 'form_submitted' | 'report_generated' | 'certificate_uploaded' | 'user_login'
  title: string
  description: string
  user: {
    name: string
    avatar?: string
    initials: string
  }
  timestamp: string
  status: 'completed' | 'pending' | 'overdue'
  department: string
}

const recentActivities: ActivityItem[] = [
  {
    id: "1",
    type: "form_submitted",
    title: "Water Quality Report - June 2024",
    description: "Monthly water quality monitoring form submitted",
    user: { name: "Sarah Chen", initials: "SC" },
    timestamp: "2 hours ago",
    status: "completed",
    department: "Water Quality"
  },
  {
    id: "2", 
    type: "report_generated",
    title: "Air Quality Analysis Q2",
    description: "Quarterly air quality report generated",
    user: { name: "Mike Johnson", initials: "MJ" },
    timestamp: "4 hours ago", 
    status: "completed",
    department: "Air Quality"
  },
  {
    id: "3",
    type: "form_submitted",
    title: "Waste Management Assessment",
    description: "Weekly waste disposal tracking form",
    user: { name: "Lisa Park", initials: "LP" },
    timestamp: "6 hours ago",
    status: "pending",
    department: "Waste Management"
  },
  {
    id: "4",
    type: "certificate_uploaded",
    title: "ISO 45001:2018 Certificate",
    description: "Updated occupational health & safety certificate",
    user: { name: "David Kim", initials: "DK" },
    timestamp: "1 day ago",
    status: "completed",
    department: "Safety"
  },
  {
    id: "5",
    type: "form_submitted",
    title: "Energy Consumption Report",
    description: "Monthly energy usage monitoring form",
    user: { name: "Emma Wilson", initials: "EW" },
    timestamp: "1 day ago",
    status: "overdue",
    department: "Energy"
  }
]

function getActivityIcon(type: string) {
  switch (type) {
    case 'form_submitted':
      return <CheckCircle className="h-4 w-4 text-green-600" />
    case 'report_generated':
      return <Eye className="h-4 w-4 text-blue-600" />
    case 'certificate_uploaded':
      return <Download className="h-4 w-4 text-purple-600" />
    default:
      return <User className="h-4 w-4 text-gray-600" />
  }
}

function getStatusBadge(status: string) {
  switch (status) {
    case 'completed':
      return <Badge className="bg-green-100 text-green-800">Completed</Badge>
    case 'pending':
      return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
    case 'overdue':
      return <Badge className="bg-red-100 text-red-800">Overdue</Badge>
    default:
      return <Badge className="bg-gray-100 text-gray-800">Unknown</Badge>
  }
}

export function RecentActivity() {
  return (
    <Card className="col-span-full lg:col-span-1">
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Latest updates across all departments</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {recentActivities.map((activity) => (
          <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors">
            <div className="flex-shrink-0">
              {getActivityIcon(activity.type)}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h4 className="text-sm font-medium truncate">{activity.title}</h4>
                {getStatusBadge(activity.status)}
              </div>
              
              <p className="text-xs text-muted-foreground mb-2">{activity.description}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Avatar className="h-5 w-5">
                    <AvatarImage src={activity.user.avatar} />
                    <AvatarFallback className="text-xs">{activity.user.initials}</AvatarFallback>
                  </Avatar>
                  <span className="text-xs text-muted-foreground">{activity.user.name}</span>
                </div>
                
                <div className="flex items-center space-x-1">
                  <Clock className="h-3 w-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">{activity.timestamp}</span>
                </div>
              </div>
              
              <div className="mt-2">
                <Badge variant="outline" className="text-xs">
                  {activity.department}
                </Badge>
              </div>
            </div>
          </div>
        ))}
        
        <Button variant="outline" className="w-full mt-4">
          View All Activities
        </Button>
      </CardContent>
    </Card>
  )
}
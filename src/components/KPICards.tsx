import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"
import { FileText, Clock, AlertTriangle, CheckCircle } from "lucide-react"

interface KPICardProps {
  title: string
  value: number
  icon: React.ReactNode
  trend?: {
    value: number
    isPositive: boolean
  }
  status: 'active' | 'overdue' | 'pending' | 'completed'
}

function KPICard({ title, value, icon, trend, status }: KPICardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-blue-50 text-blue-700 border-blue-200'
      case 'overdue':
        return 'bg-red-50 text-red-700 border-red-200'
      case 'pending':
        return 'bg-yellow-50 text-yellow-700 border-yellow-200'
      case 'completed':
        return 'bg-green-50 text-green-700 border-green-200'
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200'
    }
  }

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-blue-100 text-blue-800'
      case 'overdue':
        return 'bg-red-100 text-red-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'completed':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <Card className="relative overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className={`p-2 rounded-lg ${getStatusColor(status)}`}>
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold">{value}</div>
          <Badge className={`text-xs ${getStatusBadgeColor(status)}`}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </Badge>
        </div>
        {trend && (
          <p className={`text-xs ${trend.isPositive ? 'text-green-600' : 'text-red-600'} flex items-center mt-1`}>
            <span className="mr-1">
              {trend.isPositive ? '↗' : '↘'}
            </span>
            {Math.abs(trend.value)}% from last month
          </p>
        )}
      </CardContent>
    </Card>
  )
}

export function KPICards() {
  const kpiData = [
    {
      title: "Active Forms",
      value: 24,
      icon: <FileText className="h-4 w-4" />,
      status: 'active' as const,
      trend: { value: 12, isPositive: true }
    },
    {
      title: "Overdue Forms",
      value: 7,
      icon: <AlertTriangle className="h-4 w-4" />,
      status: 'overdue' as const,
      trend: { value: 8, isPositive: false }
    },
    {
      title: "Pending Forms",
      value: 15,
      icon: <Clock className="h-4 w-4" />,
      status: 'pending' as const,
      trend: { value: 3, isPositive: true }
    },
    {
      title: "Completed Forms",
      value: 156,
      icon: <CheckCircle className="h-4 w-4" />,
      status: 'completed' as const,
      trend: { value: 15, isPositive: true }
    }
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {kpiData.map((kpi, index) => (
        <KPICard
          key={index}
          title={kpi.title}
          value={kpi.value}
          icon={kpi.icon}
          status={kpi.status}
          trend={kpi.trend}
        />
      ))}
    </div>
  )
}
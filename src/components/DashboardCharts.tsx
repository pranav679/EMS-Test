import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "./ui/chart"
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
  Area,
  AreaChart
} from "recharts"

const departmentData = [
  { department: "Water Quality", submitted: 23, pending: 7, overdue: 3 },
  { department: "Air Quality", submitted: 18, pending: 5, overdue: 2 },
  { department: "Waste Mgmt", submitted: 31, pending: 8, overdue: 1 },
  { department: "Energy", submitted: 15, pending: 4, overdue: 2 },
  { department: "Safety", submitted: 28, pending: 6, overdue: 4 },
]

const statusData = [
  { name: "In Progress", value: 24, color: "#3b82f6" },
  { name: "Submitted", value: 156, color: "#10b981" },
  { name: "Pending Review", value: 15, color: "#f59e0b" },
  { name: "Overdue", value: 7, color: "#ef4444" }
]

const trendData = [
  { month: "Jan", forms: 45, compliance: 85 },
  { month: "Feb", forms: 52, compliance: 88 },
  { month: "Mar", forms: 48, compliance: 92 },  
  { month: "Apr", forms: 61, compliance: 89 },
  { month: "May", forms: 55, compliance: 94 },
  { month: "Jun", forms: 67, compliance: 91 }
]

const chartConfig = {
  submitted: {
    label: "Submitted",
    color: "#10b981",
  },
  pending: {
    label: "Pending", 
    color: "#f59e0b",
  },
  overdue: {
    label: "Overdue",
    color: "#ef4444",
  },
}

export function DashboardCharts() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {/* Department Performance Chart */}
      <Card className="col-span-2">
        <CardHeader>
          <CardTitle>Department-wise Form Status</CardTitle>
          <CardDescription>
            Forms submitted, pending, and overdue by department
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig}>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={departmentData}>
                <XAxis 
                  dataKey="department" 
                  tick={{ fontSize: 12 }}
                  angle={-45}
                  textAnchor="end"
                  height={60}
                />
                <YAxis tick={{ fontSize: 12 }} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="submitted" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} />
                <Bar dataKey="pending" stackId="a" fill="#f59e0b" radius={[0, 0, 0, 0]} />
                <Bar dataKey="overdue" stackId="a" fill="#ef4444" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Status Distribution Pie Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Form Status Distribution</CardTitle>
          <CardDescription>
            Overall status breakdown
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <ChartTooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Monthly Trends */}
      <Card className="col-span-full">
        <CardHeader>
          <CardTitle>Monthly Trends</CardTitle>
          <CardDescription>
            Form submissions and compliance rate over time
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <XAxis dataKey="month" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <ChartTooltip />
              <Bar yAxisId="left" dataKey="forms" fill="#3b82f6" opacity={0.7} />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="compliance"
                stroke="#10b981"
                strokeWidth={3}
                dot={{ fill: "#10b981", strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
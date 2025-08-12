import { useState, useEffect } from "react"
import { SidebarProvider, SidebarInset } from "./components/ui/sidebar"
import { DashboardSidebar } from "./components/DashboardSidebar"
import { DashboardHeader } from "./components/DashboardHeader"
import { KPICards } from "./components/KPICards"
import { DashboardCharts } from "./components/DashboardCharts"
import { RecentActivity } from "./components/RecentActivity"
import { EnvironmentalForms } from "./components/EnvironmentalForms"
import { FormBuilderList } from "./components/FormBuilderList"
import { FormBuilderCreate } from "./components/FormBuilderCreate"
import { FormBuilderPreview } from "./components/FormBuilderPreview"
import { ISOManagement } from "./components/ISOManagement"
import { EPMProjectDashboard } from "./components/EPMProjectDashboard"
import { EPMProjectCreate } from "./components/EPMProjectCreate"
import { EPMProjectPreview } from "./components/EPMProjectPreview"
import { ConsolidatedReports } from "./components/ConsolidatedReports"
import { ProjectAnalytics } from "./components/ProjectAnalytics"
import { UserManagement } from "./components/UserManagement"
import { ReportsAnalytics } from "./components/ReportsAnalytics"
import { NotificationSystem } from "./components/NotificationSystem"
import { UserProfile } from "./components/UserProfile"
import { LoginPage } from "./components/LoginPage"
import { PasswordResetPage } from "./components/PasswordResetPage"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card"
import { Button } from "./components/ui/button"
import { Progress } from "./components/ui/progress"
import { Badge } from "./components/ui/badge"
import { Toaster } from "./components/ui/sonner"
import { CalendarDays, TrendingUp, AlertCircle, Users, FileText, Shield } from "lucide-react"
import { toast } from "sonner"

// Authentication State Interface
interface AuthState {
  isAuthenticated: boolean
  user: {
    id: string
    name: string
    email: string
    role: string
    department: string
  } | null
}

// Form Builder Data Interface
interface FormBuilderData {
  formId: string
  title: string
  description: string
  department: string
  assignedTo: string
  deadline: string
  parameters: Array<{
    id: string
    parameter: string
    unit: string
    standardValue: string
    measuredValue: string
    remarks: string
  }>
}

// EPM Project Data Interface
interface ProjectFormData {
  loaNumber: string
  projectTitle: string
  assignedTo: string
  basicDetails: Array<{
    id: string
    fieldName: string
    value: string
    notes: string
  }>
  projectData: Array<{
    id: string
    parameter: string
    unit: string
    standardValue: string
    measuredValue: string
    remarks: string
  }>
}

function QuickStats() {
  const stats = [
    {
      title: "System Health",
      value: "98.5%",
      description: "All systems operational",
      icon: <TrendingUp className="h-4 w-4 text-green-600" />,
      progress: 98.5
    },
    {
      title: "Compliance Score",
      value: "94%",
      description: "Above industry average",
      icon: <Shield className="h-4 w-4 text-blue-600" />,
      progress: 94
    },
    {
      title: "Active Users",
      value: "247",
      description: "Users active this month",
      icon: <Users className="h-4 w-4 text-purple-600" />,
      progress: 82
    }
  ]

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            {stat.icon}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground mb-2">{stat.description}</p>
            <Progress value={stat.progress} className="h-2" />
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

function UpcomingDeadlines() {
  const deadlines = [
    {
      title: "Monthly Water Quality Report",
      department: "Water Quality", 
      dueDate: "June 30, 2024",
      priority: "high",
      daysLeft: 3
    },
    {
      title: "ISO 14001 Renewal",
      department: "ISO Management",
      dueDate: "July 15, 2024", 
      priority: "medium",
      daysLeft: 18
    },
    {
      title: "EPM Project Review",
      department: "Project Management",
      dueDate: "July 5, 2024",
      priority: "high", 
      daysLeft: 8
    }
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <CalendarDays className="mr-2 h-5 w-5" />
          Upcoming Deadlines
        </CardTitle>
        <CardDescription>Important dates and renewals</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {deadlines.map((deadline, index) => (
          <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
            <div className="flex-1">
              <h4 className="text-sm font-medium">{deadline.title}</h4>
              <p className="text-xs text-muted-foreground">{deadline.department}</p>
              <p className="text-xs text-muted-foreground">Due: {deadline.dueDate}</p>
            </div>
            <div className="flex items-center space-x-2">
              <Badge 
                className={`text-xs ${
                  deadline.priority === 'high' 
                    ? 'bg-red-100 text-red-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}
              >
                {deadline.daysLeft} days left
              </Badge>
              {deadline.priority === 'high' && (
                <AlertCircle className="h-4 w-4 text-red-500" />
              )}
            </div>
          </div>
        ))}
        <Button variant="outline" className="w-full">
          View All Deadlines
        </Button>
      </CardContent>
    </Card>
  )
}

function DashboardContent() {
  return (
    <main className="flex-1 space-y-6 p-6">
      {/* KPI Cards Section */}
      <section>
        <h2 className="text-lg font-semibold mb-4">Overview</h2>
        <KPICards />
      </section>

      {/* Quick Stats Section */}
      <section>
        <h2 className="text-lg font-semibold mb-4">System Status</h2>
        <QuickStats />
      </section>

      {/* Charts and Activity Section */}
      <section>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="text-lg font-semibold mb-4">Analytics</h2>
            <DashboardCharts />
          </div>
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold mb-4">Activity Feed</h2>
              <RecentActivity />
            </div>
            <UpcomingDeadlines />
          </div>
        </div>
      </section>
    </main>
  )
}

export default function App() {
  // Authentication State
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null
  })
  const [authView, setAuthView] = useState<'login' | 'reset'>('login')

  // Dashboard State
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [formBuilderSubPage, setFormBuilderSubPage] = useState<'list' | 'create' | 'preview'>('list')
  const [projectSubPage, setProjectSubPage] = useState<'dashboard' | 'create' | 'preview' | 'consolidated' | 'analytics'>('dashboard')
  const [editingTemplateId, setEditingTemplateId] = useState<string | undefined>()
  const [previewFormData, setPreviewFormData] = useState<FormBuilderData | null>(null)
  const [editingProjectId, setEditingProjectId] = useState<string | undefined>()
  const [previewProjectData, setPreviewProjectData] = useState<ProjectFormData | null>(null)

  // Check for existing session on app load
  useEffect(() => {
    const savedSession = localStorage.getItem('emsSession')
    if (savedSession) {
      try {
        const session = JSON.parse(savedSession)
        if (session.expiresAt > Date.now()) {
          setAuthState({
            isAuthenticated: true,
            user: session.user
          })
        } else {
          localStorage.removeItem('emsSession')
        }
      } catch (error) {
        localStorage.removeItem('emsSession')
      }
    }
  }, [])

  // Authentication Handlers
  const handleLogin = (credentials: { email: string; password: string; rememberMe: boolean }) => {
    const user = {
      id: "1",
      name: "John Doe",
      email: credentials.email,
      role: "WPO",
      department: "Manufacturing"
    }

    setAuthState({
      isAuthenticated: true,
      user
    })

    // Save session if "Remember Me" is checked
    if (credentials.rememberMe) {
      const session = {
        user,
        expiresAt: Date.now() + (30 * 24 * 60 * 60 * 1000) // 30 days
      }
      localStorage.setItem('emsSession', JSON.stringify(session))
    }
  }

  const handleLogout = () => {
    setAuthState({
      isAuthenticated: false,
      user: null
    })
    localStorage.removeItem('emsSession')
    setCurrentPage('dashboard')
    toast.success("Logged out successfully")
  }

  // Form Builder Handlers
  const handleCreateNewTemplate = () => {
    setEditingTemplateId(undefined)
    setFormBuilderSubPage('create')
  }

  const handleEditTemplate = (templateId: string) => {
    setEditingTemplateId(templateId)
    setFormBuilderSubPage('create')
  }

  const handlePreviewForm = (formData: FormBuilderData) => {
    setPreviewFormData(formData)
    setFormBuilderSubPage('preview')
  }

  const handleBackToTemplateList = () => {
    setFormBuilderSubPage('list')
    setEditingTemplateId(undefined)
    setPreviewFormData(null)
  }

  const handleBackToCreate = () => {
    setFormBuilderSubPage('create')
  }

  // EPM Project Handlers
  const handleCreateProject = () => {
    setEditingProjectId(undefined)
    setProjectSubPage('create')
  }

  const handleViewProject = (projectId: string) => {
    console.log('Viewing project:', projectId)
  }

  const handleEditProject = (projectId: string) => {
    setEditingProjectId(projectId)
    setProjectSubPage('create')
  }

  const handlePreviewProject = (projectData: ProjectFormData) => {
    setPreviewProjectData(projectData)
    setProjectSubPage('preview')
  }

  const handleBackToProjectDashboard = () => {
    setProjectSubPage('dashboard')
    setEditingProjectId(undefined)
    setPreviewProjectData(null)
  }

  const handleBackToProjectCreate = () => {
    setProjectSubPage('create')
  }

  const handleConsolidatedReports = () => {
    setProjectSubPage('consolidated')
  }

  const handleProjectAnalytics = () => {
    setProjectSubPage('analytics')
  }

  const renderFormBuilderContent = () => {
    switch (formBuilderSubPage) {
      case 'create':
        return (
          <FormBuilderCreate
            onNavigateBack={handleBackToTemplateList}
            onPreview={handlePreviewForm}
            templateId={editingTemplateId}
          />
        )
      case 'preview':
        return previewFormData ? (
          <FormBuilderPreview
            formData={previewFormData}
            onEdit={handleBackToCreate}
            onSave={handleBackToTemplateList}
            onNavigateBack={handleBackToTemplateList}
          />
        ) : (
          <FormBuilderList
            onCreateNew={handleCreateNewTemplate}
            onEditTemplate={handleEditTemplate}
            onNavigateBack={() => setCurrentPage('dashboard')}
          />
        )
      case 'list':
      default:
        return (
          <FormBuilderList
            onCreateNew={handleCreateNewTemplate}
            onEditTemplate={handleEditTemplate}
            onNavigateBack={() => setCurrentPage('dashboard')}
          />
        )
    }
  }

  const renderProjectContent = () => {
    switch (projectSubPage) {
      case 'create':
        return (
          <EPMProjectCreate
            onNavigateBack={handleBackToProjectDashboard}
            onPreview={handlePreviewProject}
            projectId={editingProjectId}
          />
        )
      case 'preview':
        return previewProjectData ? (
          <EPMProjectPreview
            projectData={previewProjectData}
            onEdit={handleBackToProjectCreate}
            onSave={handleBackToProjectDashboard}
            onNavigateBack={handleBackToProjectDashboard}
          />
        ) : (
          <EPMProjectDashboard
            onCreateProject={handleCreateProject}
            onViewProject={handleViewProject}
            onEditProject={handleEditProject}
            onConsolidatedReports={handleConsolidatedReports}
            onAnalytics={handleProjectAnalytics}
          />
        )
      case 'consolidated':
        return (
          <ConsolidatedReports
            onNavigateBack={handleBackToProjectDashboard}
          />
        )
      case 'analytics':
        return (
          <ProjectAnalytics
            onNavigateBack={handleBackToProjectDashboard}
          />
        )
      case 'dashboard':
      default:
        return (
          <EPMProjectDashboard
            onCreateProject={handleCreateProject}
            onViewProject={handleViewProject}
            onEditProject={handleEditProject}
            onConsolidatedReports={handleConsolidatedReports}
            onAnalytics={handleProjectAnalytics}
          />
        )
    }
  }

  const renderContent = () => {
    switch (currentPage) {
      case 'forms':
        return (
          <main className="flex-1 p-6">
            <EnvironmentalForms />
          </main>
        )
      case 'form-builder':
        return (
          <main className="flex-1 p-6">
            {renderFormBuilderContent()}
          </main>
        )
      case 'iso-management':
        return (
          <main className="flex-1 p-6">
            <ISOManagement />
          </main>
        )
      case 'projects':
        return (
          <main className="flex-1 p-6">
            {renderProjectContent()}
          </main>
        )
      case 'users':
        return (
          <main className="flex-1 p-6">
            <UserManagement />
          </main>
        )
      case 'reports':
        return (
          <main className="flex-1 p-6">
            <ReportsAnalytics />
          </main>
        )
      case 'notifications':
        return (
          <main className="flex-1 p-6">
            <NotificationSystem />
          </main>
        )
      case 'profile':
        return (
          <main className="flex-1 p-6">
            <UserProfile onNavigateBack={() => setCurrentPage('dashboard')} />
          </main>
        )
      case 'dashboard':
      default:
        return <DashboardContent />
    }
  }

  // Reset sub-pages when navigating away
  const handleNavigate = (page: string) => {
    if (page !== 'form-builder') {
      setFormBuilderSubPage('list')
      setEditingTemplateId(undefined)
      setPreviewFormData(null)
    }
    if (page !== 'projects') {
      setProjectSubPage('dashboard')
      setEditingProjectId(undefined)
      setPreviewProjectData(null)
    }
    setCurrentPage(page)
  }

  // Show authentication pages if not authenticated
  if (!authState.isAuthenticated) {
    if (authView === 'login') {
      return (
        <>
          <LoginPage
            onLogin={handleLogin}
            onForgotPassword={() => setAuthView('reset')}
          />
          <Toaster position="top-right" richColors />
        </>
      )
    }

    if (authView === 'reset') {
      return (
        <>
          <PasswordResetPage
            onBackToLogin={() => setAuthView('login')}
          />
          <Toaster position="top-right" richColors />
        </>
      )
    }
  }

  // Show main dashboard if authenticated
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <DashboardSidebar currentPage={currentPage} onNavigate={handleNavigate} />
        <SidebarInset className="flex-1">
          <DashboardHeader 
            currentPage={currentPage} 
            onNavigate={handleNavigate}
            onShowNotifications={() => setCurrentPage('notifications')}
            onShowProfile={() => setCurrentPage('profile')}
            onLogout={handleLogout}
          />
          {renderContent()}
        </SidebarInset>
      </div>
      <Toaster position="top-right" richColors />
    </SidebarProvider>
  )
}
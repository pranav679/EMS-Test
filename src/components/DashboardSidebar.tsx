import { 
  FileText, 
  BarChart3, 
  Shield, 
  Users, 
  Settings, 
  TreePine,
  ClipboardList,
  TrendingUp,
  Calendar,
  Bell
} from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarHeader,
} from "./ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"

interface DashboardSidebarProps {
  currentPage: string
  onNavigate: (page: string) => void
}

const menuItems = [
  {
    title: "Forms",
    icon: FileText,
    items: [
      { title: "Environmental Forms", key: "forms" },
      { title: "Form Builder", key: "form-builder" },
      { title: "Form Templates", key: "form-templates" },
    ]
  },
  {
    title: "Reports & Analytics",
    icon: BarChart3,
    items: [
      { title: "Report Builder", key: "report-builder" },
      { title: "All Reports", key: "reports" },
      { title: "Analytics", key: "analytics" },
    ]
  },
  {
    title: "ISO Management",
    icon: Shield,
    items: [
      { title: "Certificates", key: "iso-management" },
      { title: "Upload Certificate", key: "iso-upload" },
      { title: "Compliance Tracking", key: "iso-compliance" },
    ]
  },
  {
    title: "EPM Projects",
    icon: TreePine,
    items: [
      { title: "Project Dashboard", key: "projects" },
      { title: "Create Report", key: "project-create" },
      { title: "Consolidated Reports", key: "project-consolidated" },
    ]
  },
  {
    title: "User Management",
    icon: Users,
    items: [
      { title: "All Users", key: "users" },
      { title: "Add User", key: "user-add" },
      { title: "Roles & Permissions", key: "user-roles" },
    ]
  }
]

export function DashboardSidebar({ currentPage, onNavigate }: DashboardSidebarProps) {
  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <TreePine className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h2 className="font-medium">EMS Portal</h2>
            <p className="text-xs text-muted-foreground">Environmental Management</p>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Dashboard</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton 
                  isActive={currentPage === 'dashboard'}
                  onClick={() => onNavigate('dashboard')}
                >
                  <TrendingUp className="h-4 w-4" />
                  <span>Overview</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {menuItems.map((section) => (
          <SidebarGroup key={section.title}>
            <SidebarGroupLabel>{section.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {section.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      isActive={currentPage === item.key}
                      onClick={() => onNavigate(item.key)}
                    >
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}

        <SidebarGroup>
          <SidebarGroupLabel>System</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={() => onNavigate('settings')}>
                  <Settings className="h-4 w-4" />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <div className="flex items-center space-x-3">
          <Avatar className="h-8 w-8">
            <AvatarImage src="/placeholder-avatar.jpg" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">John Doe</p>
            <p className="text-xs text-muted-foreground truncate">Admin</p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
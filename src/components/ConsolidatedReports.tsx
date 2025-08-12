import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Textarea } from "./ui/textarea"
import { Checkbox } from "./ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { Badge } from "./ui/badge"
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
  Download,
  Eye,
  BarChart3,
  Calculator,
  FileText,
  ArrowLeft,
  Settings
} from "lucide-react"
import { toast } from "sonner@2.0.3"

interface Project {
  id: string
  loaNumber: string
  title: string
  status: string
  completionDate: string
  parameters: string[]
}

interface ConsolidatedReport {
  id: string
  title: string
  description: string
  selectedProjects: string[]
  calculations: Array<{
    parameter: string
    operation: string
    formula?: string
  }>
  createdDate: string
  status: 'draft' | 'generated'
}

const mockProjects: Project[] = [
  {
    id: "1",
    loaNumber: "LOA-2024-001", 
    title: "Water Treatment Plant Upgrade",
    status: "in-progress",
    completionDate: "2024-06-30",
    parameters: ["Environmental Impact", "Energy Consumption", "Water Usage", "CO2 Emissions"]
  },
  {
    id: "2",
    loaNumber: "LOA-2024-002",
    title: "Solar Panel Installation", 
    status: "planning",
    completionDate: "2024-08-15",
    parameters: ["Energy Consumption", "CO2 Emissions", "Environmental Impact"]
  },
  {
    id: "3",
    loaNumber: "LOA-2024-003",
    title: "Waste Management System",
    status: "review", 
    completionDate: "2024-03-30",
    parameters: ["Waste Generated", "Environmental Impact", "CO2 Emissions"]
  },
  {
    id: "4",
    loaNumber: "LOA-2023-045",
    title: "Air Quality Monitoring Setup",
    status: "completed",
    completionDate: "2023-12-15", 
    parameters: ["Air Quality Index", "Environmental Impact", "Energy Consumption"]
  }
]

const calculationOperations = [
  { value: "SUM", label: "SUM - Total of all values" },
  { value: "AVG", label: "AVG - Average of all values" },
  { value: "COUNT", label: "COUNT - Number of entries" },
  { value: "MAX", label: "MAX - Maximum value" },
  { value: "MIN", label: "MIN - Minimum value" },
  { value: "MEDIAN", label: "MEDIAN - Middle value" },
  { value: "CUSTOM", label: "CUSTOM - Custom formula" }
]

interface ConsolidatedReportsProps {
  onNavigateBack: () => void
}

export function ConsolidatedReports({ onNavigateBack }: ConsolidatedReportsProps) {
  const [selectedProjects, setSelectedProjects] = useState<string[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [reportTitle, setReportTitle] = useState("")
  const [reportDescription, setReportDescription] = useState("")
  const [calculations, setCalculations] = useState<Array<{
    id: string
    parameter: string
    operation: string
    formula?: string
  }>>([])
  const [showPreview, setShowPreview] = useState(false)

  const filteredProjects = mockProjects.filter(project =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.loaNumber.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleProjectSelection = (projectId: string, checked: boolean) => {
    if (checked) {
      setSelectedProjects(prev => [...prev, projectId])
    } else {
      setSelectedProjects(prev => prev.filter(id => id !== projectId))
    }
  }

  const getCommonParameters = () => {
    if (selectedProjects.length === 0) return []
    
    const selectedProjectData = mockProjects.filter(p => selectedProjects.includes(p.id))
    const allParameters = selectedProjectData.flatMap(p => p.parameters)
    const uniqueParameters = [...new Set(allParameters)]
    
    return uniqueParameters.filter(param => 
      selectedProjectData.every(project => project.parameters.includes(param))
    )
  }

  const addCalculation = () => {
    const commonParams = getCommonParameters()
    if (commonParams.length === 0) {
      toast.error("Select projects with common parameters first")
      return
    }

    const newCalculation = {
      id: Date.now().toString(),
      parameter: commonParams[0],
      operation: "SUM",
      formula: ""
    }
    
    setCalculations(prev => [...prev, newCalculation])
    toast.success("New calculation added")
  }

  const updateCalculation = (id: string, field: string, value: string) => {
    setCalculations(prev => prev.map(calc => 
      calc.id === id ? { ...calc, [field]: value } : calc
    ))
  }

  const removeCalculation = (id: string) => {
    setCalculations(prev => prev.filter(calc => calc.id !== id))
    toast.success("Calculation removed")
  }

  const handlePreview = () => {
    if (selectedProjects.length === 0) {
      toast.error("Please select at least one project")
      return
    }
    if (!reportTitle.trim()) {
      toast.error("Please enter a report title")
      return
    }
    if (calculations.length === 0) {
      toast.error("Please add at least one calculation")
      return
    }

    setShowPreview(true)
    toast.info("Generating consolidated report preview...")
  }

  const handleGenerate = () => {
    toast.success(`Consolidated report "${reportTitle}" generated successfully!`)
    // Reset form
    setSelectedProjects([])
    setReportTitle("")
    setReportDescription("")
    setCalculations([])
    setShowPreview(false)
  }

  const commonParameters = getCommonParameters()

  if (showPreview) {
    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="outline" onClick={() => setShowPreview(false)}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Builder
            </Button>
            <div>
              <h1 className="text-2xl font-bold">Consolidated Report Preview</h1>
              <p className="text-muted-foreground">Review your consolidated project report</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" onClick={() => setShowPreview(false)}>
              Edit Report
            </Button>
            <Button onClick={handleGenerate}>
              <Download className="mr-2 h-4 w-4" />
              Generate Report
            </Button>
          </div>
        </div>

        {/* Report Preview */}
        <Card>
          <CardHeader>
            <CardTitle>{reportTitle}</CardTitle>
            <CardDescription>{reportDescription}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Selected Projects */}
              <div>
                <h3 className="font-medium mb-3">Included Projects ({selectedProjects.length})</h3>
                <div className="grid gap-2">
                  {mockProjects.filter(p => selectedProjects.includes(p.id)).map(project => (
                    <div key={project.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">{project.title}</div>
                        <div className="text-sm text-muted-foreground">{project.loaNumber}</div>
                      </div>
                      <Badge className="bg-blue-100 text-blue-800">{project.status}</Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* Calculations Preview */}
              <div>
                <h3 className="font-medium mb-3">Calculations Applied ({calculations.length})</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Parameter</TableHead>
                      <TableHead>Operation</TableHead>
                      <TableHead>Result</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {calculations.map((calc, index) => (
                      <TableRow key={calc.id}>
                        <TableCell className="font-medium">{calc.parameter}</TableCell>
                        <TableCell>{calc.operation}</TableCell>
                        <TableCell className="text-green-600">
                          {calc.operation === 'SUM' ? `${(Math.random() * 1000).toFixed(2)}` :
                           calc.operation === 'AVG' ? `${(Math.random() * 100).toFixed(2)}` :
                           calc.operation === 'COUNT' ? selectedProjects.length :
                           calc.operation === 'MAX' ? `${(Math.random() * 200).toFixed(2)}` :
                           calc.operation === 'MIN' ? `${(Math.random() * 50).toFixed(2)}` :
                           'Calculated Value'}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={onNavigateBack}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Consolidated Project Report</h1>
            <p className="text-muted-foreground">Create combined reports from multiple projects</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={handlePreview} disabled={selectedProjects.length === 0}>
            <Eye className="mr-2 h-4 w-4" />
            Preview Report
          </Button>
        </div>
      </div>

      {/* Report Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Settings className="mr-2 h-5 w-5" />
            Report Configuration
          </CardTitle>
          <CardDescription>Configure the basic report settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Report Title *</Label>
              <Input
                value={reportTitle}
                onChange={(e) => setReportTitle(e.target.value)}
                placeholder="e.g., Q2 Environmental Impact Summary"
              />
            </div>
            <div className="space-y-2">
              <Label>Report ID</Label>
              <Input
                value={`CR-${new Date().getFullYear()}-${String(Date.now()).slice(-3)}`}
                disabled
                className="bg-muted"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Report Description</Label>
            <Textarea
              value={reportDescription}
              onChange={(e) => setReportDescription(e.target.value)}
              placeholder="Describe the purpose and scope of this consolidated report..."
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Project Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Filter className="mr-2 h-5 w-5" />
            Select Projects (LOA-wise)
          </CardTitle>
          <CardDescription>Choose projects to include in the consolidated report</CardDescription>
        </CardHeader>
        <CardContent>
          {/* Search */}
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
          </div>

          {/* Project List */}
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {filteredProjects.map((project) => (
              <div key={project.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                <Checkbox
                  id={project.id}
                  checked={selectedProjects.includes(project.id)}
                  onCheckedChange={(checked) => handleProjectSelection(project.id, !!checked)}
                />
                <div className="flex-1">
                  <div className="font-medium">{project.title}</div>
                  <div className="text-sm text-muted-foreground">
                    {project.loaNumber} • {project.parameters.length} parameters
                  </div>
                </div>
                <Badge className="bg-blue-100 text-blue-800">{project.status}</Badge>
              </div>
            ))}
          </div>

          <div className="mt-4 text-sm text-muted-foreground">
            {selectedProjects.length} project{selectedProjects.length !== 1 ? 's' : ''} selected
            {commonParameters.length > 0 && (
              <span> • {commonParameters.length} common parameter{commonParameters.length !== 1 ? 's' : ''} available</span>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Calculations */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center">
                <Calculator className="mr-2 h-5 w-5" />
                Apply Calculations
              </CardTitle>
              <CardDescription>Define calculations for common parameters across selected projects</CardDescription>
            </div>
            <Button variant="outline" onClick={addCalculation} disabled={commonParameters.length === 0}>
              <Plus className="mr-2 h-4 w-4" />
              Add Calculation
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {commonParameters.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground border rounded-lg">
              <Calculator className="mx-auto h-12 w-12 mb-4 opacity-50" />
              <p>Select projects with common parameters to add calculations</p>
            </div>
          ) : (
            <div className="space-y-4">
              {calculations.map((calc) => (
                <div key={calc.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label className="text-xs text-muted-foreground">Parameter</Label>
                      <Select value={calc.parameter} onValueChange={(value) => updateCalculation(calc.id, 'parameter', value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {commonParameters.map(param => (
                            <SelectItem key={param} value={param}>{param}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <Label className="text-xs text-muted-foreground">Operation</Label>
                      <Select value={calc.operation} onValueChange={(value) => updateCalculation(calc.id, 'operation', value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {calculationOperations.map(op => (
                            <SelectItem key={op.value} value={op.value}>{op.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {calc.operation === 'CUSTOM' && (
                      <div>
                        <Label className="text-xs text-muted-foreground">Custom Formula</Label>
                        <Input
                          value={calc.formula || ''}
                          onChange={(e) => updateCalculation(calc.id, 'formula', e.target.value)}
                          placeholder="e.g., SUM(A) / COUNT(B)"
                        />
                      </div>
                    )}
                  </div>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => removeCalculation(calc.id)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}

              {calculations.length === 0 && (
                <div className="text-center py-8 text-muted-foreground border rounded-lg">
                  <Plus className="mx-auto h-12 w-12 mb-4 opacity-50" />
                  <p>No calculations added yet</p>
                  <p className="text-sm">Click "Add Calculation" to start</p>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex justify-between items-center pt-6 border-t">
        <Button variant="outline" onClick={onNavigateBack}>
          Cancel
        </Button>
        <div className="space-x-2">
          <Button variant="outline" onClick={handlePreview} disabled={selectedProjects.length === 0 || !reportTitle.trim()}>
            <Eye className="mr-2 h-4 w-4" />
            Preview Report
          </Button>
          <Button onClick={handlePreview} disabled={selectedProjects.length === 0 || !reportTitle.trim()}>
            <BarChart3 className="mr-2 h-4 w-4" />
            Generate Report
          </Button>
        </div>
      </div>
    </div>
  )
}
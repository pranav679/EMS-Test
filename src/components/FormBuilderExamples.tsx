import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { 
  FileText, 
  Droplets, 
  Wind, 
  Trash, 
  Zap,
  Shield,
  Factory,
  Thermometer,
  Eye,
  Download,
  Plus
} from "lucide-react"
import { toast } from "sonner@2.0.3"

interface ExampleTemplate {
  id: string
  title: string
  description: string
  department: string
  category: 'water' | 'air' | 'waste' | 'energy' | 'safety' | 'general'
  parametersCount: number
  icon: React.ReactNode
  parameters: Array<{
    parameter: string
    unit: string
    standardValue: string
  }>
}

const exampleTemplates: ExampleTemplate[] = [
  {
    id: "water-quality-basic",
    title: "Basic Water Quality Monitoring",
    description: "Essential parameters for water quality assessment including pH, temperature, and dissolved oxygen",
    department: "Water Quality",
    category: "water",
    parametersCount: 6,
    icon: <Droplets className="h-5 w-5 text-blue-500" />,
    parameters: [
      { parameter: "pH Level", unit: "pH", standardValue: "6.5-8.5" },
      { parameter: "Dissolved Oxygen", unit: "mg/L", standardValue: ">5.0" },
      { parameter: "Temperature", unit: "°C", standardValue: "15-30" },
      { parameter: "Turbidity", unit: "NTU", standardValue: "<5.0" },
      { parameter: "Total Dissolved Solids", unit: "mg/L", standardValue: "<500" },
      { parameter: "Chlorine Residual", unit: "mg/L", standardValue: "0.2-2.0" }
    ]
  },
  {
    id: "air-quality-comprehensive",
    title: "Comprehensive Air Quality Assessment",
    description: "Complete air quality monitoring including particulates, gases, and atmospheric conditions",
    department: "Air Quality",
    category: "air",
    parametersCount: 8,
    icon: <Wind className="h-5 w-5 text-green-500" />,
    parameters: [
      { parameter: "PM2.5", unit: "μg/m³", standardValue: "<35" },
      { parameter: "PM10", unit: "μg/m³", standardValue: "<150" },
      { parameter: "CO", unit: "ppm", standardValue: "<9" },
      { parameter: "NO2", unit: "ppm", standardValue: "<0.053" },
      { parameter: "SO2", unit: "ppm", standardValue: "<0.075" },
      { parameter: "O3", unit: "ppm", standardValue: "<0.070" },
      { parameter: "Temperature", unit: "°C", standardValue: "Ambient" },
      { parameter: "Humidity", unit: "%", standardValue: "30-70" }
    ]
  },
  {
    id: "waste-management-tracking",
    title: "Waste Management Tracking",
    description: "Track various waste types, quantities, and disposal methods for compliance reporting",
    department: "Waste Management",
    category: "waste",
    parametersCount: 7,
    icon: <Trash className="h-5 w-5 text-orange-500" />,
    parameters: [
      { parameter: "Hazardous Waste", unit: "kg", standardValue: "As per permit" },
      { parameter: "Non-Hazardous Waste", unit: "kg", standardValue: "Record all" },
      { parameter: "Recyclable Materials", unit: "kg", standardValue: "Record all" },
      { parameter: "Liquid Waste", unit: "L", standardValue: "As per permit" },
      { parameter: "Disposal Method", unit: "Text", standardValue: "Approved methods only" },
      { parameter: "Waste Contractor", unit: "Text", standardValue: "Licensed contractors" },
      { parameter: "Disposal Date", unit: "Date", standardValue: "Within 90 days" }
    ]
  },
  {
    id: "energy-consumption",
    title: "Energy Consumption Monitoring",
    description: "Monitor electricity, gas, and other energy consumption for efficiency tracking",
    department: "Energy",
    category: "energy",
    parametersCount: 5,
    icon: <Zap className="h-5 w-5 text-yellow-500" />,
    parameters: [
      { parameter: "Electricity Consumption", unit: "kWh", standardValue: "Target: <baseline" },
      { parameter: "Natural Gas", unit: "m³", standardValue: "Target: <baseline" },
      { parameter: "Water Consumption", unit: "L", standardValue: "Target: <baseline" },
      { parameter: "Peak Demand", unit: "kW", standardValue: "Target: <contract" },
      { parameter: "Energy Efficiency", unit: "%", standardValue: ">85%" }
    ]
  },
  {
    id: "safety-inspection",
    title: "Environmental Safety Inspection",
    description: "Safety checklist for environmental hazards and protective measures assessment",
    department: "Safety",
    category: "safety",
    parametersCount: 9,
    icon: <Shield className="h-5 w-5 text-red-500" />,
    parameters: [
      { parameter: "PPE Compliance", unit: "Pass/Fail", standardValue: "Pass" },
      { parameter: "Spill Kit Availability", unit: "Pass/Fail", standardValue: "Pass" },
      { parameter: "Emergency Shower Function", unit: "Pass/Fail", standardValue: "Pass" },
      { parameter: "Eyewash Station", unit: "Pass/Fail", standardValue: "Pass" },
      { parameter: "Chemical Storage", unit: "Pass/Fail", standardValue: "Pass" },
      { parameter: "Ventilation System", unit: "Pass/Fail", standardValue: "Pass" },
      { parameter: "Fire Suppression", unit: "Pass/Fail", standardValue: "Pass" },
      { parameter: "Exit Routes Clear", unit: "Pass/Fail", standardValue: "Pass" },
      { parameter: "Safety Signage", unit: "Pass/Fail", standardValue: "Pass" }
    ]
  },
  {
    id: "industrial-emissions",
    title: "Industrial Emissions Monitoring",
    description: "Track stack emissions and atmospheric releases for regulatory compliance",
    department: "Manufacturing",
    category: "air",
    parametersCount: 6,
    icon: <Factory className="h-5 w-5 text-purple-500" />,
    parameters: [
      { parameter: "NOx Emissions", unit: "mg/m³", standardValue: "<200" },
      { parameter: "SOx Emissions", unit: "mg/m³", standardValue: "<400" },
      { parameter: "Particulate Matter", unit: "mg/m³", standardValue: "<30" },
      { parameter: "CO Emissions", unit: "mg/m³", standardValue: "<100" },
      { parameter: "Stack Temperature", unit: "°C", standardValue: "As per permit" },
      { parameter: "Flow Rate", unit: "m³/hr", standardValue: "As per permit" }
    ]
  }
]

const categoryColors = {
  water: "bg-blue-100 text-blue-800",
  air: "bg-green-100 text-green-800", 
  waste: "bg-orange-100 text-orange-800",
  energy: "bg-yellow-100 text-yellow-800",
  safety: "bg-red-100 text-red-800",
  general: "bg-gray-100 text-gray-800"
}

interface FormBuilderExamplesProps {
  isOpen: boolean
  onClose: () => void
  onSelectTemplate: (template: ExampleTemplate) => void
}

export function FormBuilderExamples({ isOpen, onClose, onSelectTemplate }: FormBuilderExamplesProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [previewTemplate, setPreviewTemplate] = useState<ExampleTemplate | null>(null)

  const categories = [
    { value: "all", label: "All Categories", count: exampleTemplates.length },
    { value: "water", label: "Water Quality", count: exampleTemplates.filter(t => t.category === "water").length },
    { value: "air", label: "Air Quality", count: exampleTemplates.filter(t => t.category === "air").length },
    { value: "waste", label: "Waste Management", count: exampleTemplates.filter(t => t.category === "waste").length },
    { value: "energy", label: "Energy", count: exampleTemplates.filter(t => t.category === "energy").length },
    { value: "safety", label: "Safety", count: exampleTemplates.filter(t => t.category === "safety").length }
  ]

  const filteredTemplates = selectedCategory === "all" 
    ? exampleTemplates 
    : exampleTemplates.filter(t => t.category === selectedCategory)

  const handleSelectTemplate = (template: ExampleTemplate) => {
    onSelectTemplate(template)
    toast.success(`Template "${template.title}" loaded successfully!`)
    onClose()
  }

  const handlePreviewTemplate = (template: ExampleTemplate) => {
    setPreviewTemplate(template)
  }

  if (previewTemplate) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {previewTemplate.icon}
                <div>
                  <DialogTitle className="text-xl">{previewTemplate.title}</DialogTitle>
                  <DialogDescription>{previewTemplate.description}</DialogDescription>
                </div>
              </div>
              <Badge className={categoryColors[previewTemplate.category]}>
                {previewTemplate.department}
              </Badge>
            </div>
          </DialogHeader>

          <Card>
            <CardHeader>
              <CardTitle>Template Preview</CardTitle>
              <CardDescription>
                This template includes {previewTemplate.parametersCount} pre-configured parameters
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {previewTemplate.parameters.map((param, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium">{param.parameter}</div>
                      <div className="text-sm text-muted-foreground">Unit: {param.unit}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">Standard Value</div>
                      <div className="text-sm text-muted-foreground">{param.standardValue}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-between pt-4 border-t">
            <Button variant="outline" onClick={() => setPreviewTemplate(null)}>
              Back to Examples
            </Button>
            <div className="space-x-2">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button onClick={() => handleSelectTemplate(previewTemplate)}>
                <Plus className="mr-2 h-4 w-4" />
                Use This Template
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">Browse Template Examples</DialogTitle>
          <DialogDescription>
            Choose from our collection of pre-built environmental monitoring templates
          </DialogDescription>
        </DialogHeader>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 py-4 border-b">
          {categories.map((category) => (
            <Button
              key={category.value}
              variant={selectedCategory === category.value ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category.value)}
            >
              {category.label} ({category.count})
            </Button>
          ))}
        </div>

        {/* Templates Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredTemplates.map((template) => (
            <Card key={template.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2">
                    {template.icon}
                    <div>
                      <CardTitle className="text-sm">{template.title}</CardTitle>
                      <Badge className={`text-xs mt-1 ${categoryColors[template.category]}`}>
                        {template.department}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <CardDescription className="text-xs mb-3 line-clamp-2">
                  {template.description}
                </CardDescription>
                
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                  <span>{template.parametersCount} parameters</span>
                  <span>Ready to use</span>
                </div>

                <div className="flex space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handlePreviewTemplate(template)}
                    className="flex-1"
                  >
                    <Eye className="mr-1 h-3 w-3" />
                    Preview
                  </Button>
                  <Button 
                    size="sm" 
                    onClick={() => handleSelectTemplate(template)}
                    className="flex-1"
                  >
                    <Plus className="mr-1 h-3 w-3" />
                    Use
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex justify-between pt-4 border-t">
          <div className="text-sm text-muted-foreground">
            {filteredTemplates.length} template{filteredTemplates.length !== 1 ? 's' : ''} found
          </div>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
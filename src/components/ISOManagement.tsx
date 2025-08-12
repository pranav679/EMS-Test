import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"
import { Input } from "./ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table"
import { 
  Upload, 
  Search, 
  Download, 
  Eye,
  Edit,
  Calendar,
  Shield,
  AlertTriangle,
  CheckCircle,
  Clock
} from "lucide-react"
import { toast } from "sonner@2.0.3"
import { UploadCertificateModal } from "./UploadCertificateModal"

interface ISOCertificate {
  id: string
  name: string
  certificateId: string
  standard: string
  issueDate: string
  renewalDate: string
  uploadedBy: string
  status: 'active' | 'expiring-soon' | 'expired'
  daysUntilExpiry: number
  organization?: string
}

const mockCertificates: ISOCertificate[] = [
  {
    id: "1",
    name: "ISO 14001:2015 Environmental Management",
    certificateId: "ISO-14001-2024",
    standard: "ISO 14001:2015",
    issueDate: "2024-01-15",
    renewalDate: "2027-01-15",
    uploadedBy: "Mike Evans",
    status: "active",
    daysUntilExpiry: 912,
    organization: "EcoTech Industries"
  },
  {
    id: "2",
    name: "ISO 9001:2015 Quality Management",
    certificateId: "ISO-9001-2024",
    standard: "ISO 9001:2015",
    issueDate: "2023-05-30",
    renewalDate: "2026-05-30",
    uploadedBy: "Sarah Johnson",
    status: "active",
    daysUntilExpiry: 673,
    organization: "EcoTech Industries"
  },
  {
    id: "3",
    name: "ISO 45001:2018 Occupational Health & Safety",
    certificateId: "ISO-45001-2023",
    standard: "ISO 45001:2018",
    issueDate: "2023-03-10",
    renewalDate: "2025-03-10",
    uploadedBy: "John Smith",
    status: "expiring-soon",
    daysUntilExpiry: 89,
    organization: "EcoTech Industries"
  },
  {
    id: "4",
    name: "ISO 50001:2018 Energy Management",
    certificateId: "ISO-50001-2022",
    standard: "ISO 50001:2018",
    issueDate: "2022-08-15",
    renewalDate: "2024-08-15",
    uploadedBy: "Lisa Chen",
    status: "expired",
    daysUntilExpiry: -45,
    organization: "EcoTech Industries"
  }
]

export function ISOManagement() {
  const [certificates, setCertificates] = useState<ISOCertificate[]>(mockCertificates)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [standardFilter, setStandardFilter] = useState("all")
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false)

  const filteredCertificates = certificates.filter(cert => {
    const matchesSearch = cert.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.certificateId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.standard.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || cert.status === statusFilter
    const matchesStandard = standardFilter === "all" || cert.standard.includes(standardFilter)
    
    return matchesSearch && matchesStatus && matchesStandard
  })

  const getStatusBadge = (status: string, daysUntilExpiry: number) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800">Active</Badge>
      case 'expiring-soon':
        return <Badge className="bg-yellow-100 text-yellow-800">Expiring Soon</Badge>
      case 'expired':
        return <Badge className="bg-red-100 text-red-800">Expired</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800">Unknown</Badge>
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short', 
      day: 'numeric'
    })
  }

  const handleDownload = (certificate: ISOCertificate) => {
    toast.success(`Downloading ${certificate.name}`)
  }

  const handleUploadSuccess = (newCertificate: any) => {
    const certificate: ISOCertificate = {
      ...newCertificate,
      id: Date.now().toString(),
      uploadedBy: "Current User",
      organization: "EcoTech Industries"
    }
    
    setCertificates(prev => [certificate, ...prev])
    setIsUploadModalOpen(false)
  }

  // Statistics calculations
  const totalCertificates = certificates.length
  const activeCertificates = certificates.filter(c => c.status === 'active').length
  const expiringCertificates = certificates.filter(c => c.status === 'expiring-soon').length
  const expiredCertificates = certificates.filter(c => c.status === 'expired').length

  const standards = [...new Set(certificates.map(c => c.standard.split(':')[0]))]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">ISO Certificate Management</h1>
          <p className="text-muted-foreground">Manage and track ISO certifications with renewal notifications</p>
        </div>
        <Button onClick={() => setIsUploadModalOpen(true)}>
          <Upload className="mr-2 h-4 w-4" />
          Upload Certificate
        </Button>
      </div>

      {/* Renewal Notifications */}
      {expiringCertificates > 0 && (
        <Card className="border-yellow-200 bg-yellow-50/50">
          <CardContent className="pt-6">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="h-4 w-4 text-yellow-600" />
              </div>
              <div>
                <h4 className="font-medium text-yellow-900">Renewal Notifications</h4>
                <p className="text-sm text-yellow-700 mt-1">
                  {expiringCertificates} certificate{expiringCertificates !== 1 ? 's' : ''} expiring soon. Review and plan for renewal.
                </p>
                {certificates.filter(c => c.status === 'expiring-soon').map(cert => (
                  <div key={cert.id} className="mt-2 text-sm text-yellow-700">
                    • {cert.name} - Expires in {cert.daysUntilExpiry} days ({formatDate(cert.renewalDate)})
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Statistics Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Certificates</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCertificates}</div>
            <p className="text-xs text-muted-foreground">
              Across all ISO standards
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Certificates</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{activeCertificates}</div>
            <p className="text-xs text-muted-foreground">
              Currently valid
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expiring Soon</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{expiringCertificates}</div>
            <p className="text-xs text-muted-foreground">
              Within 90 days
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expired</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{expiredCertificates}</div>
            <p className="text-xs text-muted-foreground">
              Need renewal
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search certificates..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>
            
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="expiring-soon">Expiring Soon</SelectItem>
                <SelectItem value="expired">Expired</SelectItem>
              </SelectContent>
            </Select>

            <Select value={standardFilter} onValueChange={setStandardFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by standard" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Standards</SelectItem>
                {standards.map(standard => (
                  <SelectItem key={standard} value={standard}>{standard}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Certificates Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Shield className="mr-2 h-5 w-5" />
            ISO Certificates ({filteredCertificates.length})
          </CardTitle>
          <CardDescription>Manage your ISO certification portfolio</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Certificate Details</TableHead>
                <TableHead>Standard</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Issue Date</TableHead>
                <TableHead>Renewal Date</TableHead>
                <TableHead>Uploaded By</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCertificates.map((certificate) => (
                <TableRow key={certificate.id} className="hover:bg-muted/50">
                  <TableCell>
                    <div>
                      <div className="font-medium">{certificate.name}</div>
                      <div className="text-sm text-muted-foreground">
                        Certificate ID: {certificate.certificateId}
                      </div>
                      {certificate.organization && (
                        <div className="text-xs text-muted-foreground">
                          {certificate.organization}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{certificate.standard}</Badge>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(certificate.status, certificate.daysUntilExpiry)}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                      {formatDate(certificate.issueDate)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                      <div>
                        <div>{formatDate(certificate.renewalDate)}</div>
                        {certificate.status === 'expiring-soon' && (
                          <div className="text-xs text-yellow-600">
                            {certificate.daysUntilExpiry} days left
                          </div>
                        )}
                        {certificate.status === 'expired' && (
                          <div className="text-xs text-red-600">
                            Expired {Math.abs(certificate.daysUntilExpiry)} days ago
                          </div>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    {certificate.uploadedBy}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDownload(certificate)}
                        className="hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200"
                      >
                        <Download className="h-4 w-4" />
                        Download
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="hover:bg-green-50 hover:text-green-700 hover:border-green-200"
                      >
                        <Edit className="h-4 w-4" />
                        Manage
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Upload Certificate Modal */}
      <UploadCertificateModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onUploadSuccess={handleUploadSuccess}
      />
    </div>
  )
}
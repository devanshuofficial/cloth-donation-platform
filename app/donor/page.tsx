import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { CheckCircle, Clock, XCircle, Info, Truck } from "lucide-react"

export default function DonorDashboard() {
  const recentDonations = [
    { id: "D001", item: "Men's T-shirt", status: "Verified", date: "2025-07-28" },
    { id: "D002", item: "Women's Jeans", status: "Pending AI Review", date: "2025-07-27" },
    { id: "D003", item: "Kids Jacket", status: "Distributed", date: "2025-07-25" },
  ]

  const aiUpdates = [
    {
      id: "AI001",
      message: "AI verification complete for D001. Item categorized as 'Casual Wear, M, Good Condition'.",
      type: "info",
    },
    { id: "AI002", message: "AI detected potential stain on D002. Manual review required.", type: "warning" },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Verified":
        return <Badge className="bg-green-500 hover:bg-green-600">Verified</Badge>
      case "Pending AI Review":
        return <Badge variant="secondary">Pending AI Review</Badge>
      case "Distributed":
        return <Badge className="bg-emerald-600 hover:bg-emerald-700">Distributed</Badge>
      case "Manual Review":
        return <Badge variant="outline">Manual Review</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  const getUpdateIcon = (type: string) => {
    switch (type) {
      case "info":
        return <Info className="h-4 w-4 text-blue-500" />
      case "warning":
        return <XCircle className="h-4 w-4 text-orange-500" />
      default:
        return <Info className="h-4 w-4 text-gray-500" />
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Donor Dashboard</h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Donations</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">{"+3 this month"}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">{"Awaiting AI verification"}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Distributed</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">{"Successfully delivered to NGOs"}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Donations</CardTitle>
          <CardDescription>Overview of your latest cloth donations.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
              <thead>
                <tr className="border-b">
                  <th className="p-2 font-semibold">Donation ID</th>
                  <th className="p-2 font-semibold">Item</th>
                  <th className="p-2 font-semibold">Status</th>
                  <th className="p-2 font-semibold">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentDonations.map((donation) => (
                  <tr key={donation.id} className="border-b last:border-b-0">
                    <td className="p-2">{donation.id}</td>
                    <td className="p-2">{donation.item}</td>
                    <td className="p-2">{getStatusBadge(donation.status)}</td>
                    <td className="p-2">{donation.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 text-right">
            <Button asChild variant="link">
              <Link href="/donor/history">View All History</Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>AI Status Updates & Notifications</CardTitle>
          <CardDescription>Real-time updates on your donations from our AI system.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {aiUpdates.map((update) => (
            <div key={update.id} className="flex items-start gap-3 p-3 border rounded-md bg-gray-50">
              {getUpdateIcon(update.type)}
              <p className="text-sm text-gray-700 flex-1">{update.message}</p>
            </div>
          ))}
          {aiUpdates.length === 0 && <p className="text-sm text-gray-500">No new AI updates at the moment.</p>}
        </CardContent>
      </Card>

      <div className="flex justify-center">
        <Button
          asChild
          className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 text-lg font-semibold rounded-md shadow-lg"
        >
          <Link href="/donor/donate">Make a New Donation</Link>
        </Button>
      </div>
    </div>
  )
}

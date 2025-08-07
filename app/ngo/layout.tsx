import type React from "react"
import { AppSidebar } from "@/components/app-sidebar"
import { SidebarInset } from "@/components/ui/sidebar"

export default function NGOLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <AppSidebar portal="ngo" />
      <SidebarInset className="flex-1 p-4 md:p-6">{children}</SidebarInset>
    </div>
  )
}

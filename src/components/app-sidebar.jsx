import * as React from "react"
import { PanelLeftIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarNav,
  SidebarNavItem,
  useSidebar
} from "@/components/ui/sidebar"

export function AppSidebar() {
  const { isMobile } = useSidebar()

  return (
    <Sidebar defaultState="expanded">
      <SidebarHeader className="flex h-14 items-center px-4">
        <div className="flex items-center gap-2">
          <PanelLeftIcon className="h-6 w-6" />
          <span className="font-semibold">Dashboard</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <div className="px-4 py-2">
          <Input placeholder="Search..." className="h-9" />
        </div>
        <SidebarNav>
          <SidebarNavItem href="#" icon={<PanelLeftIcon className="h-4 w-4" />}>
            Dashboard
          </SidebarNavItem>
          <SidebarNavItem href="#" icon={<PanelLeftIcon className="h-4 w-4" />}>
            Products
          </SidebarNavItem>
          <SidebarNavItem href="#" icon={<PanelLeftIcon className="h-4 w-4" />}>
            Customers
          </SidebarNavItem>
          <SidebarNavItem href="#" icon={<PanelLeftIcon className="h-4 w-4" />}>
            Orders
          </SidebarNavItem>
          <SidebarNavItem href="#" icon={<PanelLeftIcon className="h-4 w-4" />}>
            Analytics
          </SidebarNavItem>
        </SidebarNav>
      </SidebarContent>
      <SidebarFooter>
        <div className="flex items-center justify-between px-4 py-2">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-muted" />
            <div>
              <p className="text-sm font-medium">User Name</p>
              <p className="text-xs text-muted-foreground">user@example.com</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <PanelLeftIcon className="h-4 w-4" />
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
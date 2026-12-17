import { Tabs, TabsContent, TabsList, TabsTrigger } from "@pp-techs/bb-ui/components/tabs";

import { DemoSection } from "../../components/demo-section";

export function TabsPage() {
  return (
    <>
      <DemoSection
        title="Tabs"
        description="Switch between panels; the default list sits on a muted pill."
        className="items-start"
      >
        <Tabs defaultValue="account" className="w-full max-w-md">
          <TabsList>
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
            <TabsTrigger value="billing" disabled>
              Billing
            </TabsTrigger>
          </TabsList>
          <TabsContent value="account" className="text-muted-foreground">
            Change your name and email here.
          </TabsContent>
          <TabsContent value="password" className="text-muted-foreground">
            Pick a new password; you will be signed out of other devices.
          </TabsContent>
        </Tabs>
      </DemoSection>
      <DemoSection
        title="Line tabs and vertical tabs"
        description='`variant="line"` underlines the active tab; `orientation` stacks them.'
        className="items-start gap-8"
      >
        <Tabs defaultValue="overview" className="w-full max-w-sm">
          <TabsList variant="line">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="text-muted-foreground">
            A summary of the project.
          </TabsContent>
          <TabsContent value="analytics" className="text-muted-foreground">
            Traffic over the last 30 days.
          </TabsContent>
          <TabsContent value="reports" className="text-muted-foreground">
            Scheduled reports.
          </TabsContent>
        </Tabs>
        <Tabs defaultValue="one" orientation="vertical" className="w-full max-w-sm flex-row">
          <TabsList>
            <TabsTrigger value="one">One</TabsTrigger>
            <TabsTrigger value="two">Two</TabsTrigger>
          </TabsList>
          <TabsContent value="one" className="text-muted-foreground">
            The first panel.
          </TabsContent>
          <TabsContent value="two" className="text-muted-foreground">
            The second panel.
          </TabsContent>
        </Tabs>
      </DemoSection>
    </>
  );
}

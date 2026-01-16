import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Files, Activity, Users } from "lucide-react";

export default function Dashboard() {
  const stats = [
    { label: "Total Documents", value: "1,234", icon: FileText, color: "text-blue-600" },
    { label: "Active Templates", value: "15", icon: Files, color: "text-green-600" },
    { label: "Generated Today", value: "45", icon: Activity, color: "text-orange-600" },
    { label: "Team Members", value: "8", icon: Users, color: "text-purple-600" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's an overview of your activity.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.label}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                +20.1% from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Recent Documents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center justify-between border-b pb-2 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-blue-100 flex items-center justify-center text-blue-600">
                      DOC
                    </div>
                    <div>
                      <p className="font-medium">Credit Agreement #{1000 + i}</p>
                      <p className="text-xs text-muted-foreground">Generated 2 hours ago</p>
                    </div>
                  </div>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Completed</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-2">
            <button className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 transition-colors text-left">
              <div className="bg-primary/10 p-2 rounded">
                <FileText className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="font-medium">Create New Document</p>
                <p className="text-xs text-muted-foreground">From existing template</p>
              </div>
            </button>
            <button className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 transition-colors text-left">
              <div className="bg-green-100 p-2 rounded">
                <Files className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <p className="font-medium">Upload Template</p>
                <p className="text-xs text-muted-foreground">Add new DOCX template</p>
              </div>
            </button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

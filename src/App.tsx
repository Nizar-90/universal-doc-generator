import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "@/layouts/DashboardLayout";
import Dashboard from "@/pages/Dashboard";
import DocumentGenerator from "@/pages/DocumentGenerator";
import Login from "@/pages/Login";

import Documents from "@/pages/Documents";

// Placeholder components for routes not yet implemented
const Templates = () => <div className="p-8"><h1 className="text-2xl font-bold">Templates Library</h1><p className="text-gray-500">Coming soon...</p></div>;
const Settings = () => <div className="p-8"><h1 className="text-2xl font-bold">Settings</h1><p className="text-gray-500">Coming soon...</p></div>;

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/generator" element={<DocumentGenerator />} />
          <Route path="/templates" element={<Templates />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

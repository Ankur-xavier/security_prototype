import { useState } from "react";
import { SecurityLive } from "./components/SecurityLive";
import { AnalyticsDashboard } from "./components/AnalyticsDashboard";

export default function App() {
  const [currentPage, setCurrentPage] = useState<"security" | "analytics">("security");

  if (currentPage === "analytics") {
    return (
      <AnalyticsDashboard onBackToSecurity={() => setCurrentPage("security")} />
    );
  }

  return (
    <SecurityLive onNavigateToAnalytics={() => setCurrentPage("analytics")} />
  );
}
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ResumeProvider } from "./resume/context/ResumeContext";

// Platform layout (Jobs + Readiness + AI Resume)
import PlatformLayout from "@/components/layout/PlatformLayout";

// Job Portal (design5) - https://github.com/shravyashetty04/design5
import AppShell from "@/components/layout/AppShell";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import Saved from "./pages/Saved";
import Digest from "./pages/Digest";
import Settings from "./pages/Settings";
import Proof from "./pages/Proof";
import NotFound from "./pages/NotFound";
import Jt07Test from "./pages/Jt07Test";
import Jt08Ship from "./pages/Jt08Ship";
import JtProof from "./pages/JtProof";

// Readiness Booster - https://github.com/shravyashetty04/readiness-booster
import Landing from "./readiness/pages/Landing";
import DashboardLayout from "./readiness/layouts/DashboardLayout";
import ReadinessDashboard from "./readiness/pages/dashboard/Dashboard";
import Practice from "./readiness/pages/dashboard/Practice";
import Assessments from "./readiness/pages/dashboard/Assessments";
import Resources from "./readiness/pages/dashboard/Resources";
import Profile from "./readiness/pages/dashboard/Profile";
import Results from "./readiness/pages/Results";
import HistoryPage from "./readiness/pages/HistoryPage";
import ReadinessProofPage from "./readiness/pages/ProofPage";

// AI Resume Builder - https://github.com/shravyashetty04/Ai_Resume
import { Layout } from "./resume/components/Layout";
import { HomePage } from "./resume/pages/HomePage";
import { BuilderPage } from "./resume/pages/BuilderPage";
import { PreviewPage } from "./resume/pages/PreviewPage";
import { ProofPage as ResumeProofPage } from "./resume/pages/ProofPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <Routes>
          <Route element={<PlatformLayout />}>
            {/* Job Portal Routes */}
            <Route element={<AppShell />}>
              <Route path="/" element={<Index />} />
              <Route path="/jobs" element={<Index />} />
              <Route path="/jobs/dashboard" element={<Dashboard />} />
              <Route path="/jobs/saved" element={<Saved />} />
              <Route path="/jobs/digest" element={<Digest />} />
              <Route path="/jobs/settings" element={<Settings />} />
              <Route path="/jobs/proof" element={<Proof />} />
              <Route path="/jobs/jt/07-test" element={<Jt07Test />} />
              <Route path="/jobs/jt/08-ship" element={<Jt08Ship />} />
              <Route path="/jobs/jt/proof" element={<JtProof />} />
            </Route>

            {/* Readiness Booster Routes */}
            <Route path="/readiness" element={<Landing />} />
            <Route path="/readiness/dashboard" element={<DashboardLayout />}>
              <Route index element={<ReadinessDashboard />} />
              <Route path="practice" element={<Practice />} />
              <Route path="assessments" element={<Assessments />} />
              <Route path="resources" element={<Resources />} />
              <Route path="profile" element={<Profile />} />
            </Route>
            <Route path="/readiness/results" element={<DashboardLayout />}>
              <Route index element={<Results />} />
            </Route>
            <Route path="/readiness/history" element={<DashboardLayout />}>
              <Route index element={<HistoryPage />} />
            </Route>
            <Route path="/readiness/proof" element={<DashboardLayout />}>
              <Route index element={<ReadinessProofPage />} />
            </Route>

            {/* AI Resume Builder (Ai_Resume) */}
            <Route
              path="/resume"
              element={
                <ResumeProvider>
                  <Layout>
                    <HomePage />
                  </Layout>
                </ResumeProvider>
              }
            />
            <Route
              path="/resume/builder"
              element={
                <ResumeProvider>
                  <Layout>
                    <BuilderPage />
                  </Layout>
                </ResumeProvider>
              }
            />
            <Route
              path="/resume/preview"
              element={
                <ResumeProvider>
                  <Layout>
                    <PreviewPage />
                  </Layout>
                </ResumeProvider>
              }
            />
            <Route
              path="/resume/proof"
              element={
                <ResumeProvider>
                  <Layout>
                    <ResumeProofPage />
                  </Layout>
                </ResumeProvider>
              }
            />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

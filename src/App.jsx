import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import JobUpload from "./pages/JobUpload";
import ResumeUpload from "./pages/ResumeUpload";
import Analysis from "./pages/Analysis";
import Candidates from "./pages/Candidates";
import CandidateDetail from "./pages/CandidateDetail";
import Analytics from "./pages/Analytics";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="job-upload" element={<JobUpload />} />
          <Route path="resume-upload" element={<ResumeUpload />} />
          <Route path="analysis" element={<Analysis />} />
          <Route path="candidates" element={<Candidates />} />
          <Route path="candidates/:id" element={<CandidateDetail />} />
          <Route path="analytics" element={<Analytics />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

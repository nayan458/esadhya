import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import SignIn from "../components/profile/SignIn";
import RegisterPage from "../components/profile/RegisterPage";
import ForgotPasswordPage from "../components/profile/ForgotPasswordPage";
import SchoolRegistration from "../components/profile/SchoolRegistration";
import DashboardLayout from "../components/layout/dashboard/DashboardLayout";
import UserTable from "../components/UserTable";
import ChildOverview from "../components/ChildOverview";
import HomePage from "../pages/homepage/HomePage";
import Glad from "../modules/assessments/glad";
import { ToastContainer, Bounce } from "react-toastify";
import FACP from "../modules/assessments/facp";
import ISAA from "../modules/diagnosis/isaa";
import ReinforceAssessment from "../modules/assessments/reinforcer assessment";
import Sensory_assessment from "../modules/diagnosis/sensory screening checklist";
import NotFound from "../pages/notfound/NotFound";
import IepPartA from "../modules/iep/iep part A";
import IepPartB from "../modules/iep/iep part B";
import SubtaskManager from "../modules/iep/subtask manager";
import TaskAnalysisRecord from "../modules/iep/task analysis record";
import { useUser } from "../contexts/UserContext";
import ComputerRedinessChecklist from "../modules/diagnosis/computer rediness checklist";
import SpecialEducationForm from "../modules/assessments/special educational assessment";
// import ChildCaseHistory from "../modules/child-profiling/case-record";
import Niti from "../modules/assessments/niti";
import MDPSSections from "../modules/assessments/mdps/MDPSSections";
import Aarambh from "../modules/assessments/aarambh";
import OccupationalAssessmentParent from "../modules/assessments/occupational-assessment";
import { ChildRegistration } from "../modules/child-registration/ChildRegistration";
import SpeechAssessmentParent from "../modules/assessments/speech-therapy-assessment";
import BasicMRModule from "../modules/assessments/basic-mr/components/BasicMRModule";
import SchoolRecordsTable from "../components/SchoolRecordsTable";
import SchoolPasscodeGenerator from "../components/SchoolPasscodeGenerator";
import SchoolUserManagement from "../components/SchoolUserManagement";
import SchoolModuleManagement from "../components/SchoolModuleManagement";
import SuperAdminModuleRequests from "../components/SuperAdminModuleRequests";
import HierarchyManager from "../components/GroupModule";

// Import Protected Route Components
import { ProtectedRoute, RoleProtectedRoute } from "../components/ProtectedRoute";
import EditProfileUser from "../components/profile/EditProfileUser";
import ViewProfile from "../components/profile/ViewProfile";
import Dashboard from "../components/layout/dashboard/Dashboard";
import { EmptyClassState } from "../modules/child-registration/EmptyClassState";
import CaseRecordProforma from "../modules/child-profiling/case-record/CaseRecordProforma";

const AppRoutes = () => {

  const { selectedUser, clearSelectedUser } = useUser();

  return (
    <>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<SignIn />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/school-register" element={<SchoolRegistration />} />

        {/* Protected Dashboard Routes - Requires Authentication */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          {/* Default Dashboard Home - Shows Welcome Message */}
          <Route index element={<Dashboard />} />

          {/* Profile Routes */}
          <Route path="view-profile" element={<ViewProfile />} />
          <Route path="edit-profile" element={<EditProfileUser />} />

          {/* General Routes - All Authenticated Users */}
          <Route path="child-register" element={<ChildRegistration />} />
          <Route path="child-overview" element={<ChildOverview />} />
          <Route path="table" element={<UserTable />} />

          {/* Super Admin Only Routes */}
          <Route
            path="school-table"
            element={
              <RoleProtectedRoute allowedRoles={['SUPER_ADMIN']}>
                <SchoolRecordsTable />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="module-assignment"
            element={
              <RoleProtectedRoute allowedRoles={['SUPER_ADMIN']}>
                <SuperAdminModuleRequests />
              </RoleProtectedRoute>
            }
          />

          {/* School Admin Routes */}
          <Route
            path="user-table"
            element={
              <RoleProtectedRoute allowedRoles={['SCHOOL_ADMIN']}>
                <SchoolUserManagement />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="passcode-generator"
            element={
              <RoleProtectedRoute allowedRoles={['SCHOOL_ADMIN']}>
                <SchoolPasscodeGenerator />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="module-management"
            element={
              <RoleProtectedRoute allowedRoles={['SCHOOL_ADMIN']}>
                <SchoolModuleManagement />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="group-class"
            element={
              <RoleProtectedRoute allowedRoles={['SCHOOL_ADMIN']}>
                <HierarchyManager />
              </RoleProtectedRoute>
            }
          />

          {/* Child Profiling Routes */}
          {/* <Route
            path="child-case-history"
            element={selectedUser ? <ChildCaseHistory /> : <UserTable />}
          /> */}
           <Route
            path="child-case-history"
            element={selectedUser ? <CaseRecordProforma /> : <UserTable />}
          />

          {/* GLAD - Special Educator Only */}
          <Route
            path="glad"
            element={
              <RoleProtectedRoute allowedRoles={['SPECIAL_EDUCATOR']}>
                {selectedUser ? <Glad /> : <UserTable />}
              </RoleProtectedRoute>
            }
          />

          {/* Assessment Routes - Multiple Roles */}
          <Route
            path="facp"
            element={
              <RoleProtectedRoute allowedRoles={['SPECIAL_EDUCATOR', 'TEACHER', 'ADMIN']}>
                {selectedUser ? <FACP /> : <UserTable />}
              </RoleProtectedRoute>
            }
          />
          <Route
            path="isaa"
            element={
              <RoleProtectedRoute allowedRoles={['SPECIAL_EDUCATOR', 'MEDICAL_OFFICER', 'ADMIN']}>
                {selectedUser ? <ISAA /> : <UserTable />}
              </RoleProtectedRoute>
            }
          />
          <Route
            path="sensory-screening-checklist"
            element={
              <RoleProtectedRoute allowedRoles={['SPECIAL_EDUCATOR', 'OCCUPATIONAL_THERAPIST', 'ADMIN']}>
                {selectedUser ? <Sensory_assessment /> : <UserTable />}
              </RoleProtectedRoute>
            }
          />
          <Route
            path="computer-readiness-checklist"
            element={
              <RoleProtectedRoute allowedRoles={['SPECIAL_EDUCATOR', 'TEACHER', 'ADMIN']}>
                {selectedUser ? <ComputerRedinessChecklist /> : <UserTable />}
              </RoleProtectedRoute>
            }
          />
          <Route
            path="reinforce-assessment"
            element={
              <RoleProtectedRoute allowedRoles={['SPECIAL_EDUCATOR', 'TEACHER', 'ADMIN']}>
                {selectedUser ? <ReinforceAssessment /> : <UserTable />}
              </RoleProtectedRoute>
            }
          />
          <Route
            path="special-educational-assessment"
            element={
              <RoleProtectedRoute allowedRoles={['SPECIAL_EDUCATOR', 'ADMIN']}>
                {selectedUser ? <SpecialEducationForm /> : <UserTable />}
              </RoleProtectedRoute>
            }
          />

          {/* IEP Routes - Special Educator */}
          <Route
            path="iep-part-a"
            element={
              <RoleProtectedRoute allowedRoles={['SPECIAL_EDUCATOR', 'ADMIN']}>
                {selectedUser ? <IepPartA /> : <UserTable />}
              </RoleProtectedRoute>
            }
          />
          <Route
            path="iep-part-b"
            element={
              <RoleProtectedRoute allowedRoles={['SPECIAL_EDUCATOR', 'ADMIN']}>
                {selectedUser ? <IepPartB /> : <UserTable />}
              </RoleProtectedRoute>
            }
          />
          <Route
            path="subtask-for-shortterm-objective"
            element={
              <RoleProtectedRoute allowedRoles={['SPECIAL_EDUCATOR', 'ADMIN']}>
                {selectedUser ? <SubtaskManager /> : <UserTable />}
              </RoleProtectedRoute>
            }
          />
          <Route
            path="task-analysis"
            element={
              <RoleProtectedRoute allowedRoles={['SPECIAL_EDUCATOR', 'ADMIN']}>
                {selectedUser ? <TaskAnalysisRecord /> : <UserTable />}
              </RoleProtectedRoute>
            }
          />

          {/* Other Assessment Routes */}
          <Route
            path="niti"
            element={selectedUser ? <Niti /> : <UserTable />}
          />
          <Route
            path="mdps"
            element={selectedUser ? <MDPSSections /> : <UserTable />}
          />
          <Route
            path="aarambh"
            element={selectedUser ? <Aarambh /> : <UserTable />}
          />

          {/* Therapy Assessment Routes */}
          <Route
            path="occupational-assessment"
            element={
              <RoleProtectedRoute allowedRoles={['OCCUPATIONAL_THERAPIST', 'SPECIAL_EDUCATOR', 'ADMIN']}>
                {selectedUser ? <OccupationalAssessmentParent /> : <UserTable />}
              </RoleProtectedRoute>
            }
          />
          <Route
            path="speach-therapy-assessment"
            element={
              <RoleProtectedRoute allowedRoles={['SPEECH_THERAPIST', 'SPECIAL_EDUCATOR', 'ADMIN']}>
                {selectedUser ? <SpeechAssessmentParent /> : <UserTable />}
              </RoleProtectedRoute>
            }
          />

          <Route
            path="basic-mr"
            element={
              <RoleProtectedRoute allowedRoles={['SPECIAL_EDUCATOR', 'MEDICAL_OFFICER', 'ADMIN']}>
                {selectedUser ? <BasicMRModule /> : <UserTable />}
              </RoleProtectedRoute>
            }
          />

          {/* 404 - Catch all for dashboard routes */}
          <Route path="*" element={<NotFound />} />

           <Route path="class-creation" element={<EmptyClassState />} />
        </Route>

        {/* Redirect any unknown route to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <ToastContainer
        position="bottom-right"
        autoClose={1000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Bounce}
      />
    </>
  );
};

export default AppRoutes;

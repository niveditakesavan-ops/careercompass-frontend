import {
    BrowserRouter,
    Navigate,
    Route,
    Routes,
} from "react-router-dom";

import DashboardLayout from "../components/layout/DashboardLayout";

import ApplicationsPage from "../pages/Applications/ApplicationsPage";
import DashboardPage from "../pages/Dashboard/DashboardPage";
import InterviewPage from "../pages/Interview/InterviewPage";
import LoginPage from "../pages/Login/LoginPage";
import MockInterviewPage from "../pages/MockInterview/MockInterviewPage";
import ProfilePage from "../pages/Profile/ProfilePageFinal";
import ResumePage from "../pages/Resume/ResumePage";
import StudyPlanPage from "../pages/StudyPlan/StudyPlanPage";
import RegisterPage from "../pages/Register/RegisterPage";

import ProtectedRoute from "./ProtectedRoute";

function NotFoundPage() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">

            <div className="text-center">

                <h1 className="text-6xl font-bold text-violet-400">
                    404
                </h1>

                <p className="mt-3 text-slate-400">
                    Page not found
                </p>

            </div>

        </div>
    );
}


function AppRoutes() {
    return (
        <BrowserRouter>

            <Routes>

                {/* LOGIN */}

                <Route
                    path="/"
                    element={<LoginPage />}
                />


                {/* REGISTER */}

                <Route
                    path="/register"
                    element={<RegisterPage />}
                />


                {/* PROTECTED ROUTES */}

                <Route element={<ProtectedRoute />}>

                    <Route element={<DashboardLayout />}>


                        {/* DASHBOARD */}

                        <Route
                            path="/dashboard"
                            element={<DashboardPage />}
                        />


                        {/* APPLICATIONS */}

                        <Route
                            path="/applications"
                            element={<ApplicationsPage />}
                        />


                        {/* RESUME AI */}

                        <Route
                            path="/resume"
                            element={<ResumePage />}
                        />


                        {/* AI MOCK INTERVIEW */}

                        <Route
                            path="/mock-interview"
                            element={<MockInterviewPage />}
                        />


                        {/* INTERVIEW TRACKER */}

                        <Route
                            path="/interview"
                            element={<InterviewPage />}
                        />


                        {/* STUDY PLAN */}

                        <Route
                            path="/study-plan"
                            element={<StudyPlanPage />}
                        />


                        {/* PROFILE */}

                        <Route
                            path="/profile"
                            element={<ProfilePage />}
                        />


                    </Route>

                </Route>


                {/* HOME REDIRECT */}

                <Route
                    path="/home"
                    element={
                        <Navigate
                            to="/dashboard"
                            replace
                        />
                    }
                />


                {/* 404 */}

                <Route
                    path="*"
                    element={<NotFoundPage />}
                />

            </Routes>

        </BrowserRouter>
    );
}


export default AppRoutes;
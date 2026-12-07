import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import ProtectedRoute from "./auth/ProtectedRoute.jsx";
import TemePage from "./pages/TemePage.jsx";
import TemaDetaliuPage from "./pages/TemaDetaliuPage.jsx";
import DesprePage from "./pages/DesprePage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

export default function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                {/* Publice */}
                <Route path="/despre" element={<DesprePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />

                {/* Private: doar pentru utilizatori autentificați */}
                <Route element={<ProtectedRoute />}>
                    <Route path="/" element={<TemePage />} />
                    <Route path="/teme/:id" element={<TemaDetaliuPage />} />
                </Route>

                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    );
}

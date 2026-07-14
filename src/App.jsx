import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import IndexPage from "./pages/Index";

function App() {
    return (
        // Добавляем basename, чтобы роутер корректно работал внутри подпапки на GitHub Pages
        <Router basename="/Padlhub-React">
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<IndexPage />} />
                </Route>
            </Routes>
        </Router>
    );
}

export default App;

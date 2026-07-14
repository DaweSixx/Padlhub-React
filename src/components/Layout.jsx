import React from "react";
import { Outlet, Link } from "react-router-dom";
import logo from "../assets/logo_hab_black.svg";

const Layout = () => {
    return (
        <div
            id="allrecords"
            className="t-records"
            style={{ backgroundColor: "#ffffff", minHeight: "100vh" }}
        >
            {/* Хедер из оригинальной Tilda верстки */}
            <header
                id="rec1929079621"
                className="r t-rec"
                style={{ padding: "20px 0" }}
            >
                <div className="t396">
                    <div
                        className="t-container"
                        style={{
                            display: "flex",
                            justifyContent: "between",
                            alignItems: "center",
                        }}
                    >
                        <div
                            className="t396__elem"
                            style={{ maxWidth: "280px", margin: '0 auto' }}
                        >
                            <img
                                src={logo}
                                alt="Padlhub Logo"
                                style={{ width: "100%", height: "auto" }}
                            />
                        </div>
                    </div>
                </div>
            </header>

            {/* Контент текущей страницы */}
            <main>
                <Outlet />
            </main>

            {/* Базовый футер */}
            <footer
                style={{
                    padding: "40px 0",
                    textAlign: "center",
                    backgroundColor: "#f9f9f9",
                    marginTop: "auto",
                }}
            >
                <p style={{ color: "#777", fontSize: "14px" }}>
                    &copy; {new Date().getFullYear()} Padlhub. Все права
                    защищены.
                </p>
            </footer>
        </div>
    );
};

export default Layout;

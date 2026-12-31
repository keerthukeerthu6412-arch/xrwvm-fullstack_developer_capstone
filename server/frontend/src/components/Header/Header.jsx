import React from 'react';
import "../assets/style.css";
import "../assets/bootstrap.min.css";

const Header = () => {

    const logout = async (e) => {
        e.preventDefault();

        let username = sessionStorage.getItem("username");

        try {
            const res = await fetch(
                window.location.origin + "/djangoapp/logout",
                { method: "GET" }
            );

            if (res.ok) {
                sessionStorage.removeItem("username");
                alert("Logging out " + username + "...");
                window.location.href = "/";
            } else {
                alert("The user could not be logged out.");
            }
        } catch (error) {
            alert("Logout failed. Please try again.");
        }
    };

    let curr_user = sessionStorage.getItem("username");

    return (
        <div>
            <nav className="navbar navbar-expand-lg navbar-light"
                style={{ backgroundColor: "darkturquoise", height: "1in" }}>

                <div className="container-fluid">

                    <h2 style={{ paddingRight: "5%" }}>Dealerships</h2>

                    <button className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarText">
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarText">

                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <a className="nav-link active" href="/">Home</a>
                            </li>

                            <li className="nav-item">
                                <a className="nav-link" href="/about">About Us</a>
                            </li>

                            <li className="nav-item">
                                <a className="nav-link" href="/contact">Contact Us</a>
                            </li>
                        </ul>

                        <span className="navbar-text">
                            <div className="loginlink" id="loginlogout">

                                {curr_user ? (
                                    <div className="input_panel">
                                        <span className="username">
                                            Welcome, {curr_user}
                                        </span>

                                        <a className="nav_item"
                                            href="/"
                                            onClick={logout}>
                                            Logout
                                        </a>
                                    </div>
                                ) : (
                                    <>
                                        <a className="nav_item" href="/login">Login</a>
                                        <a className="nav_item" href="/register">Register</a>
                                    </>
                                )}

                            </div>
                        </span>

                    </div>
                </div>
            </nav>
        </div>
    );
};

export default Header;
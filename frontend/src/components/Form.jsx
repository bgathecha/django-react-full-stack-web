import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

import { ACCESS_TOKEN, REFRESH_TOKEN } from "../constants";
import "../styles/Form.css";
import LoadingIndicator from "./LoadingIndicator";


function Form({ route, method }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [password2, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const name = (method === "login"? "Login" : "Register");

    const handleSubmit = async (e) => {
        setLoading(true);
        e.preventDefault();

        // Basic validation for registration
        if (method === "register"  && password !== password2) {
            alert("Passwords do not match!");
            setLoading(false);
            return;
        }

        try {
            const res = await api.post(route, {email, password})
            if (method === 'login') {
                localStorage.setItem(ACCESS_TOKEN, res.data.access);
                localStorage.setItem(REFRESH_TOKEN, res.data.refresh);
                navigate("/");
            } else {
                navigate("/login");
            }

        } catch (error) {
            alert(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form className="form-container" onSubmit={handleSubmit} >
            <h1>{name}</h1>
            <input 
                className="form-input" 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Input Email Address"
                required
            />
            <input 
                className="form-input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Password"
                required
            />
            {(method === "register") && (
                <input 
                    className="form-input"
                    type="password"
                    value={password2}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm password"
                />
            )}

            {loading && <LoadingIndicator />}

            <button className="form-button" type="submit">
                {name}
            </button>
        </form>
    );
}

export default Form
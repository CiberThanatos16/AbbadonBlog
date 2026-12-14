import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import client from "../api/client";

export const Login = () => {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            setError("");
            const res = await client.post("/auth/login", { username, password });
            localStorage.setItem("token", res.data.token);
            navigate("/admin");
        } catch (err) {
            setError(err.response?.data?.error || "No se pudo iniciar sesión");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="admin-screen">
            <div className="admin-wrap">
                <form className="admin-form" onSubmit={handleSubmit}>
                    <h1>Acceso</h1>
                    <div className="admin-field">
                        <label htmlFor="login-user">Usuario</label>
                        <input id="login-user" value={username} onChange={(e) => setUsername(e.target.value)}
                            autoComplete="username" required />
                    </div>
                    <div className="admin-field">
                        <label htmlFor="login-pass">Contraseña</label>
                        <input id="login-pass" type="password" value={password}
                            onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
                    </div>
                    {error && <p role="alert" className="admin-message admin-message-error">{error}</p>}
                    <div className="admin-form-actions">
                        <button className="admin-save-button" type="submit" disabled={loading}>
                            {loading ? "Entrando…" : "Entrar"}
                        </button>
                    </div>
                </form>
            </div>
        </main>
    );
};
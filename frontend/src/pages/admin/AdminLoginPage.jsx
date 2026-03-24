import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../../api/client";

export default function AdminLoginPage() {
  const [form, setForm] = useState({ login: "admin", password: "admin123" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await apiRequest("/admin/login", {
        method: "POST",
        body: JSON.stringify(form)
      });
      localStorage.setItem("admin_token", response.token);
      navigate("/admin");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-page">
      <form className="card auth-card" onSubmit={handleSubmit}>
        <span className="eyebrow">Администратор</span>
        <h1>Вход в систему</h1>
        <label>
          Логин
          <input value={form.login} onChange={(e) => setForm({ ...form, login: e.target.value })} />
        </label>
        <label>
          Пароль
          <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </label>
        <button type="submit" className="button">Войти</button>
        {error && <div className="alert error">{error}</div>}
      </form>
    </div>
  );
}

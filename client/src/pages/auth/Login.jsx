import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import axios from "axios";

export default function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const redirectUser = (role) => {
    switch (role) {
  case "admin":
    navigate("/admin/dashboard");
    break;

  case "doctor":
    navigate("/doctor/dashboard");
    break;

  case "patient":
    navigate("/patient/dashboard");
    break;

  case "laboratory":
    navigate("/laboratory/dashboard");
    break;

  case "pharmacy":
    navigate("/pharmacy/dashboard");
    break;

  default:
    navigate("/");
}}

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/login`,
        formData
      );

      localStorage.setItem("token", res.data.token);
      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );
      localStorage.setItem("role", res.data.user.role);

      alert(res.data.message);

      redirectUser(res.data.user.role);
    } catch (err) {
      console.error("Sign-in failed:", err.response?.status || err.code);

      alert(
        err.response?.data?.message ||
          "Login Failed"
      );
    }

    setLoading(false);
  };

  // Google Login
  const handleGoogleSuccess = async (
    credentialResponse
  ) => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/google-login`,
        {
          credential: credentialResponse.credential,
        }
      );

      localStorage.setItem("token", res.data.token);
      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );
      localStorage.setItem(
        "role",
        res.data.user.role
      );

      alert("Google Login Successful");

      redirectUser(res.data.user.role);
    } catch (err) {
      console.error("Sign-in failed:", err.response?.status || err.code);

      alert(
        err.response?.data?.message ||
          "Google Login Failed"
      );
    }
  };

  // Google Login Error
  const handleGoogleError = () => {
    console.error("Google Login Failed");
    alert("Google Login Failed");
  };

  return (
    <main className="auth-screen">
      <section className="auth-card" aria-labelledby="sign-in-title">
        <div className="hospital-brand-mark mb-5" aria-hidden="true">+</div>
        <h1 id="sign-in-title" className="mb-1 text-3xl font-bold tracking-tight">Sign in</h1>
        <p className="hospital-subtitle mb-6">Access your AI Hospital account.</p>

        <form className="auth-form" onSubmit={handleLogin}>
          <label>
            Email address
            <input type="email" name="email" autoComplete="email" value={formData.email} onChange={handleChange} required />
          </label>
          <div>
            <label>
              Password
              <input type={showPassword ? "text" : "password"} name="password" autoComplete="current-password" value={formData.password} onChange={handleChange} required />
            </label>
            <div className="mt-2 flex justify-between gap-3 text-sm">
              <button className="auth-password-toggle" type="button" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? "Hide password" : "Show password"}
              </button>
              <Link to="/forgot-password">Forgot password?</Link>
            </div>
          </div>
          <button type="submit" className="auth-primary" disabled={loading}>
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>

        {import.meta.env.VITE_GOOGLE_CLIENT_ID && (
          <div className="my-5 flex justify-center">
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={handleGoogleError}
              size="large"
              shape="rectangular"
              use_fedcm_for_button
            />
          </div>
        )}

        <p className="hospital-subtitle mt-5 text-sm">
          New to AI Hospital? <Link to="/register">Create an account</Link>
        </p>
      </section>
    </main>
  );
}

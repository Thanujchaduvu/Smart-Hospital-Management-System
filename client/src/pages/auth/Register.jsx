import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "patient",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/register`,
        formData
      );

      alert(res.data.message);

      navigate("/");
    } catch (err) {
      console.error(err);

      alert(
        err.response?.data?.message ||
          "Registration Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-screen">
      <section className="auth-card" aria-labelledby="register-title">
        <h1 id="register-title" className="mb-2 text-3xl font-bold tracking-tight">Create an account</h1>
        <p className="hospital-subtitle mb-6">Register for the AI Hospital patient portal.</p>
        <form className="auth-form" onSubmit={handleRegister}>
          <label>
            Full name
            <input name="name" autoComplete="name" value={formData.name} onChange={handleChange} required />
          </label>
          <label>
            Email address
            <input type="email" name="email" autoComplete="email" value={formData.email} onChange={handleChange} required />
          </label>
          <label>
            Password
            <input type="password" name="password" autoComplete="new-password" value={formData.password} onChange={handleChange} required />
          </label>
          <button type="submit" className="auth-primary" disabled={loading}>
            {loading ? "Creating account…" : "Create account"}
          </button>
        </form>
        <p className="hospital-subtitle mt-5 text-sm">Already registered? <Link to="/">Sign in</Link></p>
      </section>
    </main>
  );
};

export default Register;

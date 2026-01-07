import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

type Slide = {
  title: string;
  subtitle: string;
  accentColor: string;
};

const slides: Slide[] = [
  { title: "AI Talent Cloud", subtitle: "Match skills to opportunity", accentColor: "#9fb7ff" },
  { title: "Career Sphere", subtitle: "Smart Career Navigation", accentColor: "#3aa0ff" },
  { title: "Social Sphere", subtitle: "Community Impact", accentColor: "#2ac26d" },
  { title: "AI Coaching", subtitle: "Personalized Guidance", accentColor: "#9b51e0" }
];

const Login = () => {
  const [activeIndex, setActiveIndex] = useState(1); // second slide active by default
  const [formData, setFormData] = useState({
    email: "adityabubna123@gmail.com",
    password: ""
  });
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const activeSlide = useMemo(() => slides[activeIndex], [activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      setError("Email and password are required");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("https://demo-backend-ybtn.onrender.com/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password
        })
      });

      const data = await response.json();

      if (response.ok) {
        // Success - store token if provided and redirect
        if (data.token) {
          localStorage.setItem("authToken", data.token);
        }
        // For now, just show success - you can redirect to dashboard later
        alert("Login successful!");
        // navigate("/dashboard"); // Uncomment when dashboard exists
      } else {
        setError(data.message || "Login failed. Please check your credentials.");
      }
    } catch (err) {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleDemoLogin = async () => {
    setFormData({
      email: "hello@gmail.com",
      password: "1234"
    });
    // Auto-submit after a brief moment
    setTimeout(() => {
      const form = document.querySelector("form");
      if (form) form.requestSubmit();
    }, 100);
  };

  return (
    <div className="page">
      <section className="panel left">
        <div className="hero">
          <h1
            className="hero-title"
            style={{
              textShadow: `0 0 20px ${activeSlide.accentColor}55, 0 0 8px ${activeSlide.accentColor}55`
            }}
          >
            {activeSlide.title}
          </h1>
          <p
            className="hero-subtitle"
            style={{
              color: activeSlide.accentColor
            }}
          >
            {activeSlide.subtitle}
          </p>
        </div>
        <div className="carousel-controls">
          <button className="nav-btn" aria-label="Previous slide" onClick={handlePrev}>
            ‹
          </button>
          <div className="indicators" role="tablist" aria-label="Hero slides">
            {slides.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <span
                  key={slide.title}
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`${slide.title} slide`}
                  className={isActive ? "dash active" : "dot"}
                  style={
                    isActive
                      ? {
                          background: slide.accentColor,
                          boxShadow: `0 0 10px ${slide.accentColor}99`
                        }
                      : undefined
                  }
                />
              );
            })}
          </div>
          <button className="nav-btn" aria-label="Next slide" onClick={handleNext}>
            ›
          </button>
        </div>
      </section>

      <section className="panel right">
        <div className="form-card">
          <div className="logo">
            <span className="logo-mark">AI</span>
            <span className="logo-text">ESKILL</span>
          </div>

          {error && <div className="error-message">{error}</div>}

          <form className="form" onSubmit={handleSubmit}>
            <label className="field">
              <span>Email</span>
              <input
                type="email"
                name="email"
                aria-label="Email"
                value={formData.email}
                onChange={handleInputChange}
                disabled={loading}
              />
            </label>

            <label className="field">
              <span>Password</span>
              <input
                type="password"
                name="password"
                placeholder="••••••••"
                aria-label="Password"
                value={formData.password}
                onChange={handleInputChange}
                disabled={loading}
              />
            </label>

            <div className="form-row">
              <label className="remember">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  disabled={loading}
                />
                <span>Remember me</span>
              </label>
              <button type="button" className="link-button">
                Forgot password?
              </button>
            </div>

            <button type="submit" className="primary-btn" disabled={loading}>
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <div className="demo-box">
            <div>
              <div className="demo-title">Demo Account</div>
              <div className="demo-subtitle">Try the experience</div>
            </div>
            <button className="demo-btn" type="button" onClick={handleDemoLogin} disabled={loading}>
              Use Demo
            </button>
          </div>

          <div className="auth-footer">
            <span>New here?</span>
            <Link to="/signup" className="link-button">
              Create account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Login;

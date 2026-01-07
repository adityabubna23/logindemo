import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Signup.css";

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

const Signup = () => {
  const [activeIndex, setActiveIndex] = useState(1); // second slide active by default
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [agreedToTerms, setAgreedToTerms] = useState(false);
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

    // Validation
    if (!formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
      setError("All fields are required");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (!agreedToTerms) {
      setError("Please agree to the Terms of Service and Privacy Policy");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("https://demo-backend-ybtn.onrender.com/api/create-user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          password: formData.password
        })
      });

      const data = await response.json();

      if (response.ok) {
        // Success - redirect to login
        navigate("/login");
      } else {
        setError(data.message || "Registration failed. Please try again.");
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

          <h2 className="form-heading">Create your account</h2>

          {error && <div className="error-message">{error}</div>}

          <form className="form" onSubmit={handleSubmit}>
            <label className="field">
              <span>Full Name</span>
              <input
                type="text"
                name="username"
                placeholder="John Doe"
                aria-label="Full Name"
                value={formData.username}
                onChange={handleInputChange}
                disabled={loading}
              />
            </label>

            <label className="field">
              <span>Email</span>
              <input
                type="email"
                name="email"
                placeholder="adityabubna123@gmail.com"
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

            <label className="field">
              <span>Confirm Password</span>
              <input
                type="password"
                name="confirmPassword"
                placeholder="••••••••"
                aria-label="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                disabled={loading}
              />
            </label>

            <label className="terms-checkbox">
              <input
                type="checkbox"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                disabled={loading}
              />
              <span>
                I agree to the{" "}
                <button type="button" className="link-button">
                  Terms of Service
                </button>{" "}
                and{" "}
                <button type="button" className="link-button">
                  Privacy Policy
                </button>
              </span>
            </label>

            <button type="submit" className="primary-btn" disabled={loading}>
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <div className="divider">
            <span>OR</span>
          </div>

          <div className="auth-footer">
            <span>Already have an account?</span>
            <Link to="/login" className="link-button">
              Sign in
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Signup;

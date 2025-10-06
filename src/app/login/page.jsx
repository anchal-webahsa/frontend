"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const LoginForm = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Simple login simulation for now
    if (username && password) {
      localStorage.setItem("access_token", "demo_token");
      alert("Login successful!");
      router.push("/");
    } else {
      alert("Please enter username and password");
    }
  };

  // keep your inline styles
  const styles = { /* ... keep your same style object here ... */ };

  const cssStyles = `
    @property --a {
      syntax: "<angle>";
      inherits: false;
      initial-value: 0deg;
    }
    @keyframes rotating {
      0% { --a: 0deg; }
      100% { --a: 360deg; }
    }
    .animated-box::before {
      content: "";
      position: absolute;
      width: 100%;
      height: 100%;
      background: repeating-conic-gradient(
        from var(--a),
        #22c55e 0%,
        #22c55e 5%,
        transparent 5%,
        transparent 40%,
        #22c55e 50%
      );
      filter: drop-shadow(0 15px 50px #000);
      border-radius: 20px;
      animation: rotating 4s linear infinite;
      animation-delay: -1s;
    }
    .animated-box::after {
      content: "";
      position: absolute;
      inset: 4px;
      background: #2d2d39;
      border-radius: 15px;
      border: 8px solid #25252b;
    }
    .animated-box:hover {
      width: 450px !important;
      height: 500px !important;
    }
    .animated-box:hover .login-container {
      inset: 40px !important;
    }
    .animated-box:hover .login-box {
      transform: translateY(0px) !important;
    }
    .submit-btn:hover {
      box-shadow: 0 0 10px #22c55e, 0 0 60px #22c55e !important;
    }
    .input-field::placeholder {
      color: #999;
    }
    .login-box .input-field,
    .login-box .submit-btn,
    .login-box .group {
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.5s ease;
    }
    .animated-box:hover .login-box .input-field,
    .animated-box:hover .login-box .submit-btn,
    .animated-box:hover .login-box .group {
      opacity: 1;
      pointer-events: auto;
    }
  `;

  return (
    <>
      <style>{cssStyles}</style>

      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          minWidth: "100vw",
          minHeight: "100vh",
          width: "100vw",
          height: "100vh",
          objectFit: "cover",
          zIndex: 0,
          pointerEvents: "none",
        }}
      >
        <source src="/assets/videos/Login BG.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          width: "100vw",
          background: "rgba(24,24,30,0.85)",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div className="animated-box" style={styles.box}>
          <div className="login-container" style={styles.login}>
            <div className="login-box" style={styles.loginBx}>
              <h2 style={styles.h2}>
                <i
                  className="fa-solid fa-right-to-bracket"
                  style={styles.icon}
                ></i>{" "}
                Login
              </h2>
              <form onSubmit={handleSubmit} style={styles.form} autoComplete="on">
                <input
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  style={styles.input}
                  className="input-field"
                  autoComplete="username"
                  required
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={styles.input}
                  className="input-field"
                  autoComplete="current-password"
                  required
                />
                <input
                  type="submit"
                  value="Sign in"
                  style={styles.submitButton}
                  className="submit-btn"
                />
              </form>
              <div style={styles.group} className="group">
                <Link href="/forgot-password" style={styles.link}>
                  Forgot Password
                </Link>
                <Link href="/signup" style={styles.linkSecondary}>
                  Sign up
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginForm;

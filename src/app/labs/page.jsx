"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const tasks = [
  {
    id: 1,
    title: "Module 1: Offensive Security Concepts & Linux Essentials",
    summary:
      "This module introduces the foundations of offensive security and essential Linux operations needed to navigate and exploit UNIX-based targets in OSCP environments.",
    questions: [
      {
        label: "What is the primary difference between red teaming and penetration testing?",
        name: "q1",
        options: [
          "Red teaming is broader and stealthier; pentesting is focused and time-boxed.",
          "Pentesting is illegal; red teaming is legal.",
          "Red teaming is only for physical security.",
          "Pentesting never uses social engineering.",
        ],
      },
      {
        label: "Which command shows the contents of /etc/passwd?",
        name: "q2",
        options: [
          "cat /etc/passwd",
          "ls /etc/passwd",
          "chmod /etc/passwd",
          "passwd /etc/passwd",
        ],
      },
      {
        label: "What permission does the command chmod 755 file.sh assign?",
        name: "q3",
        options: ["rwxr-xr-x", "rw-r--r--", "rwx------", "rwxrwxrwx"],
      },
      {
        label: "Scan the host 10.10.10.10 with Nmap. What open ports and services are visible?",
        name: "q4",
        options: [
          "Depends on scan, e.g., 22/ssh, 80/http",
          "Only port 80",
          "Only port 22",
          "No open ports",
        ],
      },
      {
        label:
          "Create a user named oscp_user and assign it to the hackers group. What command lists all groups the user belongs to?",
        name: "q5",
        options: [
          "groups oscp_user",
          "ls -l oscp_user",
          "cat /etc/group | grep oscp_user",
          "id -u oscp_user",
        ],
      },
    ],
  },
  {
    id: 2,
    title: "Module 2: Networking, Recon & Vulnerability Discovery",
    summary:
      "This module helps learners understand the flow of network communication and master scanning, recon, and vulnerability detection techniques using tools like Nmap, Nikto, and Gobuster.",
    questions: [
      {
        label: "What is the difference between a TCP SYN scan and a TCP Connect scan? (Select all that apply)",
        name: "q1",
        options: [
          "SYN scan is stealthier than Connect scan.",
          "Connect scan completes the full TCP handshake.",
          "SYN scan is slower than Connect scan.",
          "Connect scan is less likely to be detected.",
        ],
        multi: true,
      },
      {
        label: "Which layer of the OSI model handles IP addressing and routing? (Select all that apply)",
        name: "q2",
        options: ["Network layer", "Transport layer", "Session layer", "Physical layer"],
        multi: true,
      },
      {
        label: "What is the default port for HTTPS? (Select all that apply)",
        name: "q3",
        options: ["443", "80", "22", "21"],
        multi: true,
      },
      {
        label: "Use nikto on http://10.10.30.11. What outdated software version is detected? (Select all that apply)",
        name: "q4",
        options: [
          "Depends on scan result",
          "No outdated software",
          "Apache 2.2.8",
          "PHP 5.4.0",
        ],
        multi: true,
      },
      {
        label: "Run gobuster on the same target. What is the path to the hidden admin panel? (Select all that apply)",
        name: "q5",
        options: ["/admin", "/hidden", "/dashboard", "/secret"],
        multi: true,
      },
    ],
  },
  {
    id: 3,
    title: "Module 3: Exploitation, Privilege Escalation & Post-Exploitation",
    summary:
      "This module focuses on exploiting system vulnerabilities, escalating privileges (especially on Linux), and using post-exploitation techniques like credential dumping and persistence.",
    questions: [
      { label: "What is a buffer overflow, and how does it relate to EIP control?", name: "q1" },
      { label: "Which file stores password hashes on Linux?", name: "q2" },
      { label: "What does the SUID permission bit allow when set on a binary?", name: "q3" },
      { label: "You find a vulnerable SUID binary at /opt/custom-suid. What command exploits it to gain root?", name: "q4" },
      { label: "Use mimikatz to extract credentials. What is the plaintext password of the Administrator account?", name: "q5" },
    ],
  },
];

export default function LabsOutlinePage() {
  const [openTask, setOpenTask] = useState(null);
  const [answers, setAnswers] = useState({});
  const [submittedAnswers, setSubmittedAnswers] = useState({});
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // useEffect to handle localStorage (Next.js runs SSR)
  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsLoggedIn(Boolean(localStorage.getItem("access_token")));
    }
  }, []);

  const handleInputChange = (taskId, name, value) => {
    setAnswers((prev) => ({
      ...prev,
      [taskId]: {
        ...prev[taskId],
        [name]: value,
      },
    }));
  };

  const handleSubmitQuestion = (taskId, questionName) => {
    const answer = answers[taskId]?.[questionName];
    if (!answer || (Array.isArray(answer) && answer.length === 0)) {
      alert("Please provide an answer before submitting.");
      return;
    }
    alert(`Submitted answer for Module ${taskId}, Question ${questionName}: ${JSON.stringify(answer)}`);
    setSubmittedAnswers((prev) => ({
      ...prev,
      [taskId]: {
        ...prev[taskId],
        [questionName]: true,
      },
    }));
  };

  const isModuleComplete = (taskId) => {
    const moduleQuestions = tasks.find((t) => t.id === taskId)?.questions || [];
    const submittedCount = Object.keys(submittedAnswers[taskId] || {}).length;
    return moduleQuestions.length === submittedCount;
  };

  const allModulesCompleted = tasks.every((task) => isModuleComplete(task.id));

  return (
    <div>
      <section
        className="lab-info-section"
        style={{
          background: "#232d3f",
          color: "#fff",
          padding: "32px 0",
          textAlign: "center",
          paddingTop: "150px",
        }}
      >
        <div className="container" style={{ margin: "0 auto", textAlign: "left" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 24,
            }}
          >
            <img
              src="/assets/img/home-1/shop/Easy Level 1.png"
              alt="Lab Image"
              style={{
                width: 110,
                height: 110,
                marginRight: 32,
                borderRadius: 12,
                background: "#34495e",
                padding: 8,
                objectFit: "contain",
              }}
            />
            <div>
              <h1 style={{ fontSize: "2.2rem", marginBottom: "8px", color: "#39FF14" }}>
                Offensive Security Basics
              </h1>
              <p style={{ fontSize: "1.15rem", color: "#fff", margin: 0 }}>
                This module introduces you to the basics of offensive security, including ethical
                hacking, penetration testing, and red teaming. You'll learn foundational skills and
                perform your first hack in a safe environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Accordion Section */}
      <section style={{ background: "#181c2a", minHeight: "60vh", padding: "32px 0" }}>
        <div className="container" style={{ maxWidth: 1200, margin: "0 auto" }}>
          {tasks.map((task) => (
            <div
              key={task.id}
              style={{
                marginBottom: 18,
                borderRadius: 8,
                background: "#232d3f",
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              }}
            >
              <div
                onClick={() => setOpenTask(openTask === task.id ? null : task.id)}
                style={{
                  cursor: "pointer",
                  padding: "22px 32px",
                  display: "flex",
                  alignItems: "center",
                  borderBottom: openTask === task.id ? "1px solid #39FF14" : "none",
                  background: "#232d3f",
                  color: "#39FF14",
                  fontWeight: 700,
                  fontSize: "1.18rem",
                  transition: "background 0.2s",
                }}
              >
                <span style={{ color: "#39FF14", fontWeight: 700, marginRight: 12 }}>
                  Module {task.id}
                </span>
                <span style={{ color: "#fff", fontWeight: 600 }}>
                  {task.title.replace(/^Module \d+: /, "")}
                </span>
                <span style={{ marginLeft: "auto", color: "#fff", fontSize: 22 }}>
                  {openTask === task.id ? "▲" : "▶"}
                </span>
              </div>

              {openTask === task.id && (
                <div
                  style={{
                    padding: "24px 32px",
                    color: "#fff",
                    fontSize: "1.08rem",
                    background: "#232d3f",
                  }}
                >
                  <div style={{ marginBottom: 8, color: "#bfc9da" }}>{task.summary}</div>

                  {isLoggedIn ? (
                    <div>
                      {task.questions.map((q, idx) => (
                        <div
                          key={q.name}
                          style={{
                            marginBottom: 24,
                            background: "#1a1f2e",
                            padding: 16,
                            borderRadius: 8,
                          }}
                        >
                          <label
                            style={{
                              color: "#39FF14",
                              fontWeight: 600,
                              display: "block",
                              marginBottom: 6,
                            }}
                          >
                            Question {idx + 1}. {q.label}
                          </label>

                          <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                            {/* Module 1 - Radio */}
                            {task.id === 1 && q.options ? (
                              <div style={{ flex: 1 }}>
                                {q.options.map((opt, i) => (
                                  <label
                                    key={i}
                                    style={{
                                      display: "block",
                                      marginBottom: 6,
                                      color: "#fff",
                                    }}
                                  >
                                    <input
                                      type="radio"
                                      name={`module1-${q.name}`}
                                      value={opt}
                                      checked={answers[task.id]?.[q.name] === opt}
                                      onChange={() =>
                                        handleInputChange(task.id, q.name, opt)
                                      }
                                      disabled={submittedAnswers[task.id]?.[q.name]}
                                      style={{ marginRight: 8 }}
                                    />
                                    {opt}
                                  </label>
                                ))}
                              </div>
                            ) : task.id === 2 && q.options && q.multi ? (
                              // Module 2 - Checkbox
                              <div style={{ flex: 1 }}>
                                {q.options.map((opt, i) => (
                                  <label
                                    key={i}
                                    style={{
                                      display: "block",
                                      marginBottom: 6,
                                      color: "#fff",
                                    }}
                                  >
                                    <input
                                      type="checkbox"
                                      name={`module2-${q.name}`}
                                      value={opt}
                                      checked={
                                        Array.isArray(answers[task.id]?.[q.name]) &&
                                        answers[task.id][q.name].includes(opt)
                                      }
                                      onChange={(e) => {
                                        const prev = Array.isArray(
                                          answers[task.id]?.[q.name]
                                        )
                                          ? answers[task.id][q.name]
                                          : [];
                                        if (e.target.checked) {
                                          handleInputChange(task.id, q.name, [
                                            ...prev,
                                            opt,
                                          ]);
                                        } else {
                                          handleInputChange(
                                            task.id,
                                            q.name,
                                            prev.filter((v) => v !== opt)
                                          );
                                        }
                                      }}
                                      disabled={submittedAnswers[task.id]?.[q.name]}
                                      style={{ marginRight: 8 }}
                                    />
                                    {opt}
                                  </label>
                                ))}
                              </div>
                            ) : (
                              // Text Input (Module 3)
                              <input
                                type="text"
                                value={answers[task.id]?.[q.name] || ""}
                                onChange={(e) =>
                                  handleInputChange(task.id, q.name, e.target.value)
                                }
                                style={{
                                  flex: 1,
                                  padding: "10px",
                                  borderRadius: 4,
                                  border: "1px solid #34495e",
                                  background: "#181c2a",
                                  color: "#fff",
                                }}
                                placeholder="Answer Here"
                                disabled={submittedAnswers[task.id]?.[q.name]}
                              />
                            )}

                            <button
                              onClick={() => handleSubmitQuestion(task.id, q.name)}
                              style={{
                                background: submittedAnswers[task.id]?.[q.name]
                                  ? "#2ecc71"
                                  : "#0FA30F",
                                color: "#fff",
                                border: "none",
                                borderRadius: 4,
                                padding: "10px 24px",
                                fontWeight: 700,
                                cursor: "pointer",
                                minWidth: "100px",
                              }}
                              disabled={submittedAnswers[task.id]?.[q.name]}
                            >
                              {submittedAnswers[task.id]?.[q.name]
                                ? "Submitted"
                                : "Submit"}
                            </button>
                          </div>
                        </div>
                      ))}

                      {isModuleComplete(task.id) && (
                        <div
                          style={{
                            marginTop: 16,
                            padding: 12,
                            background: "#2ecc71",
                            color: "#fff",
                            borderRadius: 4,
                            textAlign: "center",
                          }}
                        >
                          Module Completed! 🎉
                        </div>
                      )}
                    </div>
                  ) : (
                    <button
                      style={{
                        background: "#0FA30F",
                        color: "#fff",
                        border: "none",
                        borderRadius: 4,
                        padding: "12px 32px",
                        fontWeight: 700,
                        fontSize: "1.1rem",
                        marginTop: 18,
                        cursor: "pointer",
                      }}
                      onClick={() => (window.location.href = "/login")}
                    >
                      Login to Answer
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}

          {allModulesCompleted && (
            <div
              style={{
                marginTop: 48,
                background: "#0FA30F",
                color: "#fff",
                padding: "18px 24px",
                borderRadius: 8,
                textAlign: "center",
                fontWeight: 600,
                fontSize: "1.2rem",
              }}
            >
              🏆 Well Done! You've completed the Offensive Security Intro.
              <br />
              Ready to take the next step? Head to{" "}
              <b>Linux Fundamentals for Hackers</b>.
            </div>
          )}
        </div>
      </section>

      {/* Lab Navigation */}
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          maxWidth: 1200,
          margin: "24px auto 0",
          padding: "0 24px",
        }}
      >
        <Link href="/labs/2" className="lab-nav-btn">
          Next Lab →
        </Link>
      </div>
    </div>
  );
}




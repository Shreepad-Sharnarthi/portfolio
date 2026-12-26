export const projects = [
  {
    id: "machineguard-ai",
    category: "Live project",
    title: "MachineGuard AI — Predictive Maintenance Platform",
    summary:
      "Live predictive-maintenance platform serving a trained NASA C-MAPSS model: remaining-useful-life RMSE 15.0 cycles and anomaly-detection F1 0.94, with a real-time fault-injection simulator.",
    problem:
      "Industrial machines fail without warning; maintenance teams need early anomaly signals and a reliable estimate of remaining useful life.",
    solution:
      "Trained HistGradientBoosting (RUL) and Isolation Forest (anomaly) models on NASA C-MAPSS FD001 with engine-level splits to prevent leakage and 212 rolling, lag and trend features. FastAPI serves the model with a train-on-startup lifecycle; readings, predictions and alerts persist in PostgreSQL.",
    contribution:
      "Built the full stack: ML training/evaluation pipeline, FastAPI + PostgreSQL backend, React dashboard with WebSocket sensor stream, Docker setup and GitHub Actions CI (40 backend + 15 ML tests).",
    stack: ["Python", "FastAPI", "React", "PostgreSQL", "scikit-learn", "Docker", "WebSockets"],
    liveUrl: "https://machineguard-dashboard.onrender.com",
    apiUrl: "https://machineguard-ai-vocy.onrender.com/docs",
    repoUrl: "https://github.com/Shreepad-Sharnarthi/MachineGuard-AI",
  },
  {
    id: "hr-analytics",
    category: "Live project",
    title: "HR Analytics & HRMS",
    summary:
      "Live full HRMS with role-based access and employee self-service, attendance, leave, Decimal payroll workflow, recruitment pipeline and audit log — 81 automated tests.",
    problem:
      "Employee administration involves connected workflows for attendance, leave, payroll and recruitment, with different access for HR, managers and employees.",
    solution:
      "Django + DRF application with HR Admin / Manager / Employee roles, object-level scoping, attendance with late and leave integration, payroll draft-to-paid workflow with unpaid-leave deductions, validated recruitment stage transitions, signal-based audit log and in-app notifications.",
    contribution:
      "Designed and built all modules, analytics dashboard (Chart.js), REST API and seeded demo accounts for each role. Demo login: demo / demo1234 (also manager / employee).",
    stack: ["Python", "Django", "Django REST Framework", "Chart.js", "Bootstrap", "Pandas"],
    liveUrl: "https://hr-analytics-employee-management.onrender.com/",
    demoNote: "Demo login: demo / demo1234 · manager / demo1234 · employee / demo1234",
    repoUrl: "https://github.com/Shreepad-Sharnarthi/HR-Analytics-Employee-Management-System",
  },
  {
    id: "packaging-quality",
    category: "Professional",
    title: "Packaging Quality & Production Management System",
    summary:
      "Production Django application supporting packaging quality-management and production workflows across departmental modules.",
    problem:
      "Quality and production workflows depend on consistent records, usable forms and reports that remain dependable as data grows.",
    solution:
      "Maintained application behaviour across quality modules, corrected data retrieval and consistency issues, and improved report output for larger exports.",
    contribution:
      "Resolved application and frontend defects, improved record retrieval and data consistency, and validated an Excel report formatting fix with targeted regression checks.",
    stack: [
      "Python",
      "Django",
      "Django ORM",
      "Microsoft SQL Server",
      "HTML",
      "JavaScript",
      "jQuery",
      "GitLab",
    ],
    repoUrl: "",
  },
  {
    id: "calling-telemetry",
    category: "Professional",
    title: "Centralized Calling & Telemetry Monitoring Platform",
    summary:
      "Backend reporting and monitoring contributions for a centralised enterprise telephony platform.",
    problem:
      "Reporting and operations need trustworthy data paths and signals that help teams spot growing work queues.",
    solution:
      "Contributed reporting investigation and service monitoring improvements, including authenticated metrics access and threshold-based backlog alerting.",
    contribution:
      "Implemented and validated monitoring behaviour, investigated call-report data relationships for more accurate reporting, and worked across FastAPI, PostgreSQL and containerised services.",
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Docker",
      "Redis",
      "RabbitMQ",
      "Celery",
      "Prometheus",
    ],
    repoUrl: "",
  },
  {
    id: "egret",
    category: "Personal & academic",
    title: "Egret — AI-Powered Precision Agriculture Platform",
    summary:
      "Flask application that uses the Gemini API to provide AI-powered crop recommendations.",
    problem:
      "Crop recommendations depend on preparing input data consistently before it is used in an analysis flow.",
    solution:
      "Created automated preprocessing and feature-engineering pipelines with Pandas and NumPy to support recommendation workflows.",
    contribution:
      "Built the Flask application and data preparation pipeline connecting structured inputs to AI-generated crop recommendations.",
    stack: ["Python", "Flask", "Pandas", "NumPy", "Gemini API"],
    repoUrl: "https://github.com/Shreepad-Sharnarthi/AI-Powered-Precision-Agriculture-Platform-Egret-",
  },
  {
    id: "ai-diagnostic",
    category: "Personal & academic",
    title: "AI Diagnostic System",
    summary:
      "Machine-learning diagnostic pipeline using Random Forest and MobileNetV2.",
    problem:
      "A diagnostic model needs a repeatable pipeline and clear evaluation of its predictions.",
    solution:
      "Built an end-to-end workflow and assessed it using accuracy, precision, recall and F1-score.",
    contribution:
      "Worked across data preparation, model training and evaluation for a pipeline combining classical machine learning and image modelling.",
    stack: ["Python", "Scikit-learn", "Random Forest", "MobileNetV2"],
    repoUrl: "",
  },
];

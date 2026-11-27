"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  BrainCircuit,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  ClipboardList,
  Command,
  GraduationCap,
  LayoutDashboard,
  Library,
  Menu,
  Moon,
  MoreHorizontal,
  PanelLeftClose,
  Plus,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { CustomizationPage } from "@/components/customization/customization-page";

type NavigationItem = {
  label: string;
  icon: LucideIcon;
};

type NavigationGroup = {
  label: string;
  items: NavigationItem[];
};

const navigation: NavigationGroup[] = [
  {
    label: "Workspace",
    items: [
      { label: "Overview", icon: LayoutDashboard },
      { label: "My Workspace", icon: Library },
    ],
  },
  {
    label: "Learning",
    items: [
      { label: "My Learning", icon: BookOpen },
      { label: "Course Catalog", icon: GraduationCap },
      { label: "Learning Paths", icon: Activity },
      { label: "AI Tutor", icon: BrainCircuit },
      { label: "Assessments", icon: ClipboardList },
    ],
  },
  {
    label: "Management",
    items: [
      { label: "Courses", icon: Library },
      { label: "Students", icon: Users },
      { label: "Faculty", icon: GraduationCap },
      { label: "Examinations", icon: ClipboardList },
    ],
  },
  {
    label: "Intelligence",
    items: [
      { label: "AI Insights", icon: Sparkles },
      { label: "Learning Analytics", icon: Activity },
    ],
  },
  {
    label: "Administration",
    items: [
      { label: "Organization", icon: Building2 },
      { label: "Roles & Permissions", icon: ShieldCheck },
      { label: "Customization", icon: Settings2 },
    ],
  },
];

const courses = [
  {
    title: "Applied Machine Learning",
    category: "Artificial Intelligence",
    instructor: "Dr. Sarah Ahmed",
    progress: 78,
    color: "violet",
    initials: "ML",
  },
  {
    title: "Enterprise Systems Design",
    category: "Information Systems",
    instructor: "Prof. Daniel Kim",
    progress: 54,
    color: "blue",
    initials: "ES",
  },
  {
    title: "Data Structures & Algorithms",
    category: "Computer Science",
    instructor: "Dr. Hamza Malik",
    progress: 91,
    color: "amber",
    initials: "DS",
  },
];

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function AppShell() {
  const [activePage, setActivePage] = useState("Overview");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [search, setSearch] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);

  const filteredNavigation = useMemo(() => {
    if (!search.trim()) return navigation;

    return navigation
      .map((group) => ({
        ...group,
        items: group.items.filter((item) =>
          item.label.toLowerCase().includes(search.toLowerCase()),
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [search]);

  const isOverview = activePage === "Overview";

  function navigate(label: string) {
    setActivePage(label);
    setMobileOpen(false);
    setSearch("");
  }

  return (
    <div className={`app-shell ${dark ? "dark" : ""}`}>
      {mobileOpen && (
        <button
          className="mobile-overlay"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={[
          "sidebar",
          collapsed ? "sidebar-collapsed" : "",
          mobileOpen ? "sidebar-mobile-open" : "",
        ].join(" ")}
      >
        <div className="brand">
          <div className="brand-mark">
            <GraduationCap size={21} strokeWidth={2.2} />
          </div>

          {!collapsed && (
            <div className="brand-copy">
              <span>comprehensive</span>
              <small>Learning intelligence</small>
            </div>
          )}

          <button
            className="sidebar-close mobile-only"
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <div className="organization-switcher">
          <div className="organization-avatar">N</div>

          {!collapsed && (
            <>
              <div className="organization-copy">
                <strong>Northstar University</strong>
                <span>Enterprise workspace</span>
              </div>
              <ChevronDown size={15} className="muted-icon" />
            </>
          )}
        </div>

        <nav className="navigation">
          {filteredNavigation.map((group) => (
            <div className="navigation-group" key={group.label}>
              {!collapsed && (
                <div className="navigation-label">{group.label}</div>
              )}

              {group.items.map((item) => {
                const Icon = item.icon;
                const active = activePage === item.label;

                return (
                  <button
                    key={item.label}
                    title={collapsed ? item.label : undefined}
                    className={`navigation-item ${active ? "active" : ""}`}
                    onClick={() => navigate(item.label)}
                  >
                    <Icon size={18} strokeWidth={1.8} />
                    {!collapsed && <span>{item.label}</span>}
                    {item.label === "AI Tutor" && !collapsed && (
                      <span className="nav-new">AI</span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button className="navigation-item" onClick={() => navigate("Help & Support")}>
            <CircleHelp size={18} />
            {!collapsed && <span>Help & Support</span>}
          </button>

          <div className="profile-card">
            <div className="profile-avatar">AR</div>

            {!collapsed && (
              <>
                <div className="profile-copy">
                  <strong>Ali Raza</strong>
                  <span>Platform administrator</span>
                </div>
                <MoreHorizontal size={18} className="muted-icon" />
              </>
            )}
          </div>
        </div>

        <button
          className="collapse-button desktop-only"
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight size={16} /> : <PanelLeftClose size={16} />}
          {!collapsed && <span>Collapse sidebar</span>}
        </button>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="icon-button mobile-only"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={19} />
            </button>

            <div className="breadcrumb">
              <span>Workspace</span>
              <ChevronRight size={14} />
              <strong>{activePage}</strong>
            </div>
          </div>

          <div className="topbar-actions">
            <div className="global-search">
              <Search size={16} />
              <input
                aria-label="Search navigation"
                placeholder="Search anything..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              <kbd><Command size={10} /> K</kbd>
            </div>

            <div className="notification-wrapper">
              <button
                className="icon-button notification-button"
                onClick={() => setShowNotifications(!showNotifications)}
                aria-label="Notifications"
              >
                <Bell size={18} />
                <span className="notification-dot" />
              </button>

              {showNotifications && (
                <div className="notification-popover">
                  <div className="popover-heading">
                    <strong>Notifications</strong>
                    <span>3 new</span>
                  </div>
                  <div className="notification-item">
                    <span className="notification-icon violet-bg">
                      <ClipboardList size={16} />
                    </span>
                    <div>
                      <strong>Assessment submitted</strong>
                      <p>24 new submissions need review.</p>
                      <small>12 minutes ago</small>
                    </div>
                  </div>
                  <div className="notification-item">
                    <span className="notification-icon blue-bg">
                      <Users size={16} />
                    </span>
                    <div>
                      <strong>New learner enrollment</strong>
                      <p>18 learners joined a course.</p>
                      <small>1 hour ago</small>
                    </div>
                  </div>
                  <div className="notification-item">
                    <span className="notification-icon green-bg">
                      <CheckCircle2 size={16} />
                    </span>
                    <div>
                      <strong>Weekly report is ready</strong>
                      <p>Your learning report has been generated.</p>
                      <small>Yesterday</small>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              className="icon-button"
              onClick={() => setDark(!dark)}
              aria-label="Toggle theme"
              title="Toggle theme"
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <div className="topbar-divider" />

            <button className="topbar-profile" onClick={() => navigate("Profile")}>
              <div className="profile-avatar">AR</div>
              <ChevronDown size={14} className="muted-icon" />
            </button>
          </div>
        </header>

        <div className="page-content">
          {isOverview ? (
            <Dashboard />
          ) : activePage === "Customization" ? (
            <CustomizationPage />
          ) : (
            <ModulePlaceholder
              title={activePage}
              onBack={() => navigate("Overview")}
            />
          )}
        </div>
      </main>
    </div>
  );
}

function Dashboard() {
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">MONDAY, NOVEMBER 2, 2026</div>
          <h1>Good morning, Ali <span className="greeting-wave">✦</span></h1>
          <p>Here&apos;s what&apos;s happening across your learning environment.</p>
        </div>

        <div className="heading-actions">
          <button className="button button-secondary">
            <CalendarDays size={16} />
            This month
            <ChevronDown size={14} />
          </button>
          <button className="button button-primary">
            <Plus size={17} />
            Create course
          </button>
        </div>
      </div>

      <section className="metrics-grid">
        <MetricCard
          label="Total learners"
          value="2,840"
          change="+8.2%"
          description="Compared to last month"
          icon={Users}
          tone="violet"
        />
        <MetricCard
          label="Active courses"
          value="124"
          change="+12"
          description="New courses this term"
          icon={BookOpen}
          tone="blue"
        />
        <MetricCard
          label="Completion rate"
          value="78.6%"
          change="+4.8%"
          description="Compared to last month"
          icon={CheckCircle2}
          tone="green"
        />
        <MetricCard
          label="Learning hours"
          value="12.4k"
          change="+6.1%"
          description="Hours this month"
          icon={Activity}
          tone="amber"
        />
      </section>

      <section className="dashboard-grid">
        <div className="content-column">
          <div className="panel engagement-panel">
            <div className="panel-heading">
              <div>
                <h2>Learning engagement</h2>
                <p>Learning activity across your institution</p>
              </div>
              <button className="text-button">
                View analytics <ArrowUpRight size={14} />
              </button>
            </div>

            <div className="chart-summary">
              <div>
                <strong>8,492</strong>
                <span>Learning sessions</span>
              </div>
              <div className="chart-positive">
                <ArrowUpRight size={14} />
                12.8%
              </div>
            </div>

            <EngagementChart />
            <div className="chart-footer">
              <span><i className="legend-dot" /> Active learning sessions</span>
              <span>Last 7 days</span>
            </div>
          </div>

          <div className="panel courses-panel">
            <div className="panel-heading">
              <div>
                <h2>Courses in focus</h2>
                <p>Recently accessed learning spaces</p>
              </div>
              <button className="text-button">View all <ArrowUpRight size={14} /></button>
            </div>

            <div className="course-list">
              {courses.map((course) => (
                <div className="course-row" key={course.title}>
                  <div className={`course-monogram ${course.color}`}>
                    {course.initials}
                  </div>
                  <div className="course-details">
                    <strong>{course.title}</strong>
                    <span>{course.instructor} · {course.category}</span>
                    <div className="progress-track">
                      <div style={{ width: `${course.progress}%` }} />
                    </div>
                  </div>
                  <strong className="course-progress">{course.progress}%</strong>
                  <button className="course-more" aria-label={`More about ${course.title}`}>
                    <MoreHorizontal size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="right-column">
          <div className="panel intelligence-panel">
            <div className="panel-heading">
              <div>
                <h2><Sparkles size={16} /> AI intelligence</h2>
                <p>Signals detected by your platform</p>
              </div>
              <span className="live-indicator">LIVE</span>
            </div>

            <div className="insight-card">
              <div className="insight-label">
                <span className="insight-dot" />
                ATTENTION REQUIRED
              </div>
              <h3>Engagement is declining in two cohorts</h3>
              <p>
                Weekly participation has decreased by 14% in first-year
                Computer Science. Consider reviewing course pacing.
              </p>
              <button className="insight-link">
                Investigate signal <ArrowUpRight size={14} />
              </button>
            </div>

            <div className="insight-secondary">
              <div className="insight-secondary-icon green-bg">
                <ArrowUpRight size={17} />
              </div>
              <div>
                <strong>Assessment performance improved</strong>
                <p>Average scores increased by 6.3% this month.</p>
              </div>
            </div>

            <div className="insight-secondary">
              <div className="insight-secondary-icon blue-bg">
                <Users size={17} />
              </div>
              <div>
                <strong>Enrollment opportunity</strong>
                <p>Three courses have available capacity.</p>
              </div>
            </div>

            <button className="button button-secondary full-width">
              Explore AI insights <ArrowUpRight size={14} />
            </button>
          </div>

          <div className="panel deadlines-panel">
            <div className="panel-heading">
              <div>
                <h2>Upcoming deadlines</h2>
                <p>What needs attention next</p>
              </div>
              <button className="icon-button small-icon" aria-label="More deadlines">
                <MoreHorizontal size={17} />
              </button>
            </div>

            <Deadline
              date="02"
              month="NOV"
              title="Machine Learning — Project 2"
              detail="24 submissions · Due today"
              urgent
            />
            <Deadline
              date="03"
              month="NOV"
              title="Midterm assessment"
              detail="Data Structures · Tomorrow"
            />
            <Deadline
              date="06"
              month="NOV"
              title="Research proposal review"
              detail="16 submissions · Friday"
            />
          </div>
        </div>
      </section>

      <footer className="dashboard-footer">
        <span>Comprehensive Learning Intelligence</span>
        <span>Demo environment · Data shown is illustrative</span>
      </footer>
    </>
  );
}

function MetricCard({
  label,
  value,
  change,
  description,
  icon: Icon,
  tone,
}: {
  label: string;
  value: string;
  change: string;
  description: string;
  icon: LucideIcon;
  tone: string;
}) {
  return (
    <div className="metric-card">
      <div className="metric-top">
        <span>{label}</span>
        <div className={`metric-icon ${tone}`}>
          <Icon size={18} />
        </div>
      </div>
      <div className="metric-value">{value}</div>
      <div className="metric-bottom">
        <span className="metric-change"><ArrowUpRight size={13} /> {change}</span>
        <span>{description}</span>
      </div>
    </div>
  );
}

function EngagementChart() {
  const values = [38, 52, 44, 68, 58, 82, 72];
  const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <div className="engagement-chart">
      {values.map((value, index) => (
        <div className="chart-column" key={labels[index]}>
          <div className="chart-bar-area">
            <div
              className={`chart-bar ${index === 5 ? "highlight" : ""}`}
              style={{ height: `${value}%` }}
            />
          </div>
          <span>{labels[index]}</span>
        </div>
      ))}
    </div>
  );
}

function Deadline({
  date,
  month,
  title,
  detail,
  urgent = false,
}: {
  date: string;
  month: string;
  title: string;
  detail: string;
  urgent?: boolean;
}) {
  return (
    <div className="deadline-row">
      <div className={`deadline-date ${urgent ? "urgent" : ""}`}>
        <strong>{date}</strong>
        <span>{month}</span>
      </div>
      <div className="deadline-copy">
        <strong>{title}</strong>
        <span>{detail}</span>
      </div>
      {urgent && <span className="urgent-label">Today</span>}
    </div>
  );
}

function ModulePlaceholder({
  title,
  onBack,
}: {
  title: string;
  onBack: () => void;
}) {
  return (
    <div className="module-placeholder">
      <div className="eyebrow">COMPREHENSIVE / WORKSPACE</div>
      <div className="module-placeholder-icon">
        <Command size={25} />
      </div>
      <h1>{title}</h1>
      <p>
        This workspace is part of the Comprehensive platform.
        We'll build this module as the application develops.
      </p>
      <button className="button button-primary" onClick={onBack}>
        <ChevronLeft size={16} /> Back to overview
      </button>
    </div>
  );
}

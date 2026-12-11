export default function DashboardHeader() {
  return (
    <header className="dashboard-header">
      <a className="brand" href="#overview" aria-label="UniNest home">
        <span className="brand-mark" aria-hidden="true">U</span>
        <span className="brand-copy">UniNest<small>STUDENT COMMUNITY</small></span>
      </a>
      <div className="header-title">
        <h1>Student Dashboard</h1>
        <p>Your campus, all in one place.</p>
      </div>
      <nav aria-label="Dashboard navigation">
        <a href="#overview">Overview</a>
        <a href="#students">Students</a>
        <a href="#about">About</a>
      </nav>
    </header>
  );
}

DashboardHeader.propTypes = {};

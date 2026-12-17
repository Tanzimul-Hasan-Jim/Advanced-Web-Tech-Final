import AddStudentForm from './components/AddStudentForm';
import SortControls from './components/SortControls';
import SearchBar from './components/SearchBar';
import LoadingSpinner from './components/LoadingSpinner';
import { useContext, useEffect } from 'react';
import DashboardHeader from './components/DashboardHeader';
import StudentCard from './components/StudentCard';
import StatBadge from './components/StatBadge';
import { StudentContext } from './context/StudentContext';

export default function App() {
  const { students, loading, storageWarning, setQuery, visibleStudents } = useContext(StudentContext);
  useEffect(() => {
    document.title = 'Dashboard — ' + visibleStudents.length + ' Students';
  }, [visibleStudents.length]);
  return (
    <div className="dashboard">
      <DashboardHeader />
      <main id="overview">{storageWarning && <p className="storage-warning" role="alert">{storageWarning}</p>}
        <section className="welcome">
          <p className="eyebrow">NORTHSTAR UNIVERSITY / SPRING 2027</p>
          <h2>Make room for<br />what comes next.</h2>
          <p>One place to follow student journeys, celebrate progress and keep learning in motion.</p>
        </section>
        <section className="summary" aria-label="Dashboard statistics">
          <StatBadge label="Students" value={students.length} />
          <StatBadge label="Average GPA" value={(students.length ? students.reduce((sum, s) => sum + s.gpa, 0) / students.length : 0).toFixed(2)} />
          <StatBadge label="Semester" value="Spring 2027" />
        </section>
        <section id="students" aria-labelledby="students-heading">
          <div className="section-heading"><div><p className="eyebrow">PEOPLE WITH PLANS</p><h2 id="students-heading">Student directory</h2></div><span>Curiosity looks good on you.</span></div>
          <SearchBar /><SortControls />{loading && <LoadingSpinner />}{!loading && <p className="results-count" role="status">Showing {visibleStudents.length} of {students.length} students</p>}{!loading && visibleStudents.length === 0 && <div className="empty-state"><h3>No students found</h3><p>Try another name or major.</p><button type="button" onClick={() => setQuery("")}>Clear search</button></div>}<div className="student-grid">{visibleStudents.map(student => <StudentCard key={student.id} {...student} />)}</div>
        </section>
        <AddStudentForm />
      </main>
      <footer id="about">Northstar University · Dhaka · Learn by making.</footer>
    </div>
  );
}
App.propTypes = {};







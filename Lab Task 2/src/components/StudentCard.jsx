import PropTypes from 'prop-types';
import CourseTag from './CourseTag';
import StatBadge from './StatBadge';

export default function StudentCard({ name, id, gpa, major, avatar, courses = [], credits = 0, isFavorite = false, onFavoriteChange }) {
  return (
    <article className="student-card">
      <div className="profile">
        <img className="avatar" src={avatar} alt={`${name} profile`} width="64" height="64" />
        <p className="student-id"><span>STUDENT</span> {id}</p>
        <h3>{name}</h3><p className="student-major">{major}</p>
      </div>
      <div className="card-stats"><StatBadge label="GPA" value={gpa.toFixed(2)} /><StatBadge label="Credits" value={credits} /></div>
      <div className="courses" aria-label="Enrolled courses">{courses.map(course => <CourseTag key={course.courseName} {...course} />)}</div>
      <button type="button" className={`favorite-button ${isFavorite ? 'is-favorite' : ''}`} aria-pressed={isFavorite} aria-label={`Favorite ${name}`} onClick={() => onFavoriteChange(id, !isFavorite)}>{isFavorite ? '\u2605 Favorited' : '\u2606 Favorite'}</button>
    </article>
  );
}
StudentCard.propTypes = {
  isFavorite: PropTypes.bool, onFavoriteChange: PropTypes.func.isRequired,
  name: PropTypes.string.isRequired, id: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired, major: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired, credits: PropTypes.number,
  courses: PropTypes.arrayOf(PropTypes.shape({ courseName: PropTypes.string.isRequired, color: PropTypes.string })),
};

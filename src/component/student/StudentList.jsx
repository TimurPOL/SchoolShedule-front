import StudentItem from './StudentItem';
import './StudentList.css';

function StudentList({ students }) {
    return(
      
<div className="teachers-wrapper">
  <ul className="teachers-list">
    {students.map(student=> (
      <li key={student.id}>
        <div className="student-card">
          <StudentItem student={student} />
        </div>
      </li>
    ))}
  </ul>
</div> )
}
export default StudentList;
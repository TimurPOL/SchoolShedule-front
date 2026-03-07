import TeacherItem from './TeacherItem';
import './TeacherList.css';

function TeacherList({ teachers }) {
    return(
      
<div className="teachers-wrapper">
  <ul className="teachers-list">
    {teachers.map(teacher => (
      <li key={teacher.id}>
        <div className="teacher-card">
          <TeacherItem teacher={teacher} />
        </div>
      </li>
    ))}
  </ul>
</div> )
}
export default TeacherList;
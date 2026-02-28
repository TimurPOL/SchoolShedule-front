import './TeacherItem.css';

function TeacherItem({teacher}) {
   return (
  <div className="teacher-item">
  <h3 className="teacher-name">
    {teacher.name} {teacher.surname}
  </h3>
  <p className="teacher-info teacher-id">
    ID: {teacher.id}
  </p>
  <p className="teacher-info teacher-age">
    Age: {teacher.age}
  </p>
</div>
  )
}
export default TeacherItem;
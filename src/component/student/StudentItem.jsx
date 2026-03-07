import './StudentItem.css';

function StudentItem({student}) {
   return (
  <div className="student-item">
  <h3 className="student-name">
    {student.name} {student.surname}
  </h3>
  <p className="student-info student-id">
    ID: {student.id}
  </p>
  <p className="student-info student-age">
    Age: {student.age}
  </p>
</div>
  )
}
export default StudentItem;
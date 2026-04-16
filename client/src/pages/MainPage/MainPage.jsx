import { Link } from "react-router-dom";

export default function MainPage(props) {
  return (
    <>
      <div>
        <Link to={`/createstudent`}>
          <p>Student create form</p>
        </Link>
        <Link to={`/students`}>
          <p>Student list</p>
        </Link>

        <br/>

        <Link to={`/createclassofstudents`}>
          <p>ClassOfStudents create form</p>
        </Link>
        <Link to={`/classofstudentss`}>
          <p>ClassOfStudents list</p>
        </Link>

        <br/>

        <Link to={`/createsubject`}>
          <p>Subject create form</p>
        </Link>
        <Link to={`/subjects`}>
          <p>Subject list</p>
        </Link>

        <br/>
        
        <Link to={`/createteacher`}>
          <p>Teacher create form</p>
        </Link>
        <Link to={`/teachers`}>
          <p>Teacher list</p>
        </Link>
      </div>
    </>
  );
}

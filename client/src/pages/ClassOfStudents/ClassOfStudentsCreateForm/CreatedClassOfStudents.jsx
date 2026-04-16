import { useParams, Link } from "react-router-dom";

export default function CreatedClassOfStudents() {
  const { id } = useParams();

  return (
    <>
      <p>ClassOfStudents was created: {id}</p>
      <Link to={`/classofstudents/${id}`}>
        <p>View classofstudents</p>
      </Link>
      <Link to={`/`}>
        <p>Go back</p>
      </Link>
    </>
  );
}

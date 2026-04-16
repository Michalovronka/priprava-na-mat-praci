import { Link, useParams } from "react-router-dom";

export default function ClassOfStudentsDeleted() {
  const { id } = useParams();

  return (
    <>
      <p>Your classofstudents {id} was deleted</p>
      <Link to={"/"}>
        <p>Go home</p>
      </Link>
    </>
  );
}

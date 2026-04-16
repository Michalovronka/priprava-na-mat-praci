import { Link, useParams, useNavigate } from "react-router-dom";
import { getClassOfStudentsById, deleteClassOfStudents } from "../../../models/ClassOfStudents";
import { useEffect, useState } from "react";

export default function ClassOfStudentsView() {
  const { id } = useParams();
  const [classofstudents, setClassOfStudents] = useState();
  const [loaded, setLoaded] = useState();
  const [formData, setFormData] = useState();
  const [info, setInfo] = useState();
  const navigate = useNavigate();

  const load = async () => {
    const data = await getClassOfStudentsById(id);
    if (data.status === 500 || data.status === 404) return setLoaded(null);
    if (data.status === 200) {
      setClassOfStudents(data.payload);
      setLoaded(true);
    }
  }

  const handleDelete = async (e) => {
    e.preventDefault();
    if (formData === "delete") {
      const result = await deleteClassOfStudents(id);
      if (result.status === 200) {
        redirect(id);
      } else {
        setInfo(result.msg);
      }
    } else {
      setInfo("Wrong classofstudents name");
    }
  }

  const handleChange = (e) => {
    setFormData(e.target.value);
  }

  const redirect = (id) => {
    return navigate(`/deletedclassofstudents/${id}`);
  }


  useEffect(() => {
    load();
  }, []);

  if (loaded === null) {
    return (
      <>
        <p>ClassOfStudents not found</p>
      </>
    )
  }

  if (!loaded) {
    return (
      <>
        <p>Loading classofstudents...</p>
      </>
    )
  }

  return (
    <>
      <h1>ClassOfStudents view</h1>
      <p>ClassOfStudents year: {classofstudents.year}</p>
      <p>ClassOfStudents code: {classofstudents.code}</p>
      <p>ClassOfStudents isRootClass: {`${classofstudents.isRootClass}`}</p>
      <p>ClassOfStudents classroomCode: {classofstudents.classroomCode}</p>
      <form>
        <p>Napište jméno kočky pro smazání kočky</p>
        <input type="text" placeholder="delete" onChange={handleChange}/>
        <button onClick={handleDelete}>Delete classofstudents</button>
        <p>{info}</p>
      </form>
      <Link to={`/updateclassofstudents/${id}`}>
        <p>Update classofstudents</p>
      </Link>
      <Link to={"/"}>
        <p>Go back</p>
      </Link>
    </>
  );
}

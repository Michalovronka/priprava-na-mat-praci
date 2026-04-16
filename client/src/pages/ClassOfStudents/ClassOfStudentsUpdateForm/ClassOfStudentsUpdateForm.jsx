import { Link, useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { updateClassOfStudents, getClassOfStudentsById } from "../../../models/ClassOfStudents";

export default function ClassOfStudentsUpdateForm() {
  const { id } = useParams();  
  const [formData, setFormData] = useState();
  const [info, setInfo] = useState();
  const [loaded, setLoaded] = useState();
  const [classofstudents, setClassOfStudents] = useState();
  const navigate = useNavigate();

  const load = async () => {
    const data = await getClassOfStudentsById(id);
    if (data.status === 500 || data.status === 404) return setLoaded(null);
    if (data.status === 200) {
      setClassOfStudents(data.payload);
      setFormData(data.payload);
      setLoaded(true);
    }
  }

  const postForm = async () => {
    const classofstudents = await updateClassOfStudents(id, formData);
    if (classofstudents.status === 200) {
      redirectToSuccessPage(classofstudents.payload._id);
    } else {
      setInfo(classofstudents.msg);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCheckboxChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.checked });
  };

  
  const handlePost = (e) => {
    e.preventDefault();
    postForm();
  };

  const redirectToSuccessPage = (id) => {
    return navigate(`/classofstudents/${id}`);
  };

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
      <h1>ClassOfStudents update form</h1>

      <form>

      <input
          type="number"
          required
          name="year"
          placeholder="Enter year"
          defaultValue={classofstudents.year}
          onChange={(e) => handleChange(e)}
        />
        <input
          type="string"
          required
          name="code"
          placeholder="Enter code"
          defaultValue={classofstudents.code}
          onChange={(e) => handleChange(e)}
        />

        <input
          type="checkbox"
          name="isRootClass"
          placeholder="Enter isRootClass"
          checked={formData?.isRootClass}
          onChange={(e) => handleCheckboxChange(e)}
        />

        <input
          type="number"
          required
          name="classroomCode"
          placeholder="Enter classroomCode"
          defaultValue={classofstudents.classroomCode}
          onChange={(e) => handleChange(e)}
        />

        <button onClick={handlePost}>Update classofstudents</button>
      </form>
      <p>{info}</p>
      <Link to={"/"}>
        <p>Go back</p>
      </Link>
    </>
  );
}

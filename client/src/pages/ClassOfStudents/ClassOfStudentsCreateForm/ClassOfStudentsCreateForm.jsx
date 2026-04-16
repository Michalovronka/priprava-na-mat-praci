import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { createClassOfStudents } from "../../../models/ClassOfStudents";

export default function ClassOfStudentsCreateForm() {
  //useState - vytvoreni promenne v reactu
  // nazev promenne, setter       useState(default_hodnota)
  const [formData, setFormData] = useState();
  const [info, setInfo] = useState();
  const navigate = useNavigate();

  const postForm = async () => {
    const classofstudents = await createClassOfStudents(formData);
    if (classofstudents.status === 201) {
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
    return navigate(`/createdclassofstudents/${id}`);
  };

  return (
    <>
      <h1>ClassOfStudents create form</h1>

      <form>
      <input
          type="number"
          required
          name="year"
          placeholder="Enter year"
          onChange={(e) => handleChange(e)}
        />
        <input
          type="string"
          required
          name="code"
          placeholder="Enter code"
          onChange={(e) => handleChange(e)}
        />

        <input
          type="checkbox"
          name="isRootClass"
          placeholder="Enter isRootClass"
          onChange={(e) => handleCheckboxChange(e)}
        />

        <input
          type="number"
          required
          name="classroomCode"
          placeholder="Enter classroomCode"
          onChange={(e) => handleChange(e)}
        />

        <button onClick={handlePost}>Create classofstudents</button>
      </form>
      <p>{info}</p>
      <Link to={"/"}>
        <p>Go back</p>
      </Link>
    </>
  );
}

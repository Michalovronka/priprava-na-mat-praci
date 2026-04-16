import { Link, useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { updateStudent, getStudentById, addClass } from "../../../models/Student";
import { getAllClassOfStudents } from "../../../models/ClassOfStudents";

export default function StudentUpdateForm() {
  const { id } = useParams();

  const [formData, setFormData] = useState({});
  const [selectedClass, setSelectedClass] = useState();
  const [info, setInfo] = useState();
  const [loaded, setLoaded] = useState(false);
  const [student, setStudent] = useState();
  const [classOfStudents, setClassOfStudents] = useState([]);

  const navigate = useNavigate();

  const load = async () => {
    const data = await getStudentById(id);

    if (data.status === 500 || data.status === 404) {
      return setLoaded(null);
    }

    if (data.status === 200) {
      setStudent(data.payload);

      if (data.payload.classOfStudents) {
        setSelectedClass(
          typeof data.payload.classOfStudents === "object"
            ? data.payload.classOfStudents._id
            : data.payload.classOfStudents
        );
      }

      setLoaded(true);
    }
  };

  const loadClassesOfStudents = async () => {
    const data = await getAllClassOfStudents();

    if (data.status === 500 || data.status === 404) {
      return setLoaded(null);
    }

    if (data.status === 200) {
      setClassOfStudents(data.payload);
    }
  };

  const postForm = async () => {
    const student = await updateStudent(id, formData);

    if (student.status === 200) {
      redirectToSuccessPage(student.payload._id);
    } else {
      setInfo(student.msg);
    }
  };

  const postClass = async () => {

    const student = await addClass(id, {
      _id: selectedClass,
    });

    if (student.status === 200) {
      setInfo("Trida pridana")
    } else {
      setInfo(student.msg);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePost = (e) => {
    e.preventDefault();
    postForm();
  };

  const handleAddingClass = (e) => {
    e.preventDefault();
    postClass();
  };

  const redirectToSuccessPage = (id) => {
    return navigate(`/student/${id}`);
  };

  useEffect(() => {
    loadClassesOfStudents();
    load();
  }, []);

  if (loaded === null) return <p>Student not found</p>;
  if (!loaded) return <p>Loading student...</p>;

  return (
    <>
      <h1>Student update form</h1>

      <form>
        <input
          type="text"
          required
          name="name"
          placeholder="Enter name"
          defaultValue={student.name}
          onChange={handleChange}
        />

        <input
          type="number"
          required
          name="age"
          placeholder="Enter age"
          defaultValue={student.age}
          onChange={handleChange}
        />

        <input
          type="number"
          required
          name="averageGrade"
          placeholder="Enter averageGrade"
          defaultValue={student.averageGrade}
          onChange={handleChange}
        />

        <button onClick={handlePost}>Update student</button>
      </form>

      <br />

      <label>
        Vyber si tridu:
        <select
          value={selectedClass || ""} 
          onChange={(e) => setSelectedClass(e.target.value)}
        >
          <option value="">Select a class</option>

          {classOfStudents.map((item) => (
            <option key={item._id} value={item._id}>
              {item.year}.{item.code}
            </option>
          ))}
        </select>
      </label>

      <br />

      <button onClick={handleAddingClass}>
        Add class to student
      </button>

      <p>{info}</p>

      <Link to={"/"}>
        <p>Go back</p>
      </Link>
    </>
  );
}
import { Link } from "react-router-dom";
import ClassOfStudentsLink from "./ClassOfStudentsLink";
import { useState, useEffect } from "react";
import { getAllClassOfStudents } from "../../../models/ClassOfStudents";

export default function ClassOfStudentsList() {
  const [classofstudents, setClassOfStudents] = useState();
  const [loaded, setLoaded] = useState(false);

  const load = async () => {
    const data = await getAllClassOfStudents();
    if (data.status === 500 || data.status === 404) return setLoaded(null);
    if (data.status === 200) {
      setClassOfStudents(data.payload);
      setLoaded(true);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (loaded === null) {
    return (
      <>
        <p>ClassOfStudents not found</p>
      </>
    );
  }

  if (!loaded) {
    return (
      <>
        <p>ClassOfStudents are loading</p>
      </>
    );
  }

  return (
    <>
      <h1>ClassOfStudents list</h1>
      {
        classofstudents.map((classofstudents, index) => (
            <ClassOfStudentsLink key={index} name={classofstudents.code} id={classofstudents._id} />
        ))
      }
      <Link to={"/"}>
        <p>Go back</p>
      </Link>
    </>
  );
}

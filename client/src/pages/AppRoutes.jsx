import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainPage from "./MainPage/MainPage";
import StudentView from "./Student/StudentView/StudentView";
import StudentList from "./Student/StudentList/StudentList";
import StudentCreateForm from "./Student/StudentCreateForm/StudentCreateForm";
import StudentUpdateForm from "./Student/StudentUpdateForm/StudentUpdateForm";
import CreatedStudent from "./Student/StudentCreateForm/CreatedStudent";
import StudentDeleted from "./Student/StudentView/StudentDeleted";

import ClassOfStudentsView from "./ClassOfStudents/ClassOfStudentsView/ClassOfStudentsView";
import ClassOfStudentsList from "./ClassOfStudents/ClassOfStudentsList/ClassOfStudentsList";
import ClassOfStudentsCreateForm from "./ClassOfStudents/ClassOfStudentsCreateForm/ClassOfStudentsCreateForm";
import ClassOfStudentsUpdateForm from "./ClassOfStudents/ClassOfStudentsUpdateForm/ClassOfStudentsUpdateForm";
import CreatedClassOfStudents from "./ClassOfStudents/ClassOfStudentsCreateForm/CreatedClassOfStudents";
import ClassOfStudentsDeleted from "./ClassOfStudents/ClassOfStudentsView/ClassOfStudentsDeleted";

import SubjectView from "./Subject/SubjectView/SubjectView";
import SubjectList from "./Subject/SubjectList/SubjectList";
import SubjectCreateForm from "./Subject/SubjectCreateForm/SubjectCreateForm";
import SubjectUpdateForm from "./Subject/SubjectUpdateForm/SubjectUpdateForm";
import CreatedSubject from "./Subject/SubjectCreateForm/CreatedSubject";
import SubjectDeleted from "./Subject/SubjectView/SubjectDeleted";

import TeacherView from "./Teacher/TeacherView/TeacherView";
import TeacherList from "./Teacher/TeacherList/TeacherList";
import TeacherCreateForm from "./Teacher/TeacherCreateForm/TeacherCreateForm";
import TeacherUpdateForm from "./Teacher/TeacherUpdateForm/TeacherUpdateForm";
import CreatedTeacher from "./Teacher/TeacherCreateForm/CreatedTeacher";
import TeacherDeleted from "./Teacher/TeacherView/TeacherDeleted";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/student/:id" element={<StudentView />} />
        <Route path="/students" element={<StudentList />} />
        <Route path="/createstudent" element={<StudentCreateForm />} />
        <Route path="/updatestudent/:id" element={<StudentUpdateForm />} />
        <Route path="/createdstudent/:id" element={<CreatedStudent />} />
        <Route path="/deletedstudent/:id" element={<StudentDeleted />} />

        <Route path="/classofstudents/:id" element={<ClassOfStudentsView />} />
        <Route path="/classofstudentss" element={<ClassOfStudentsList />} />
        <Route path="/createclassofstudents" element={<ClassOfStudentsCreateForm />} />
        <Route path="/updateclassofstudents/:id" element={<ClassOfStudentsUpdateForm />} />
        <Route path="/createdclassofstudents/:id" element={<CreatedClassOfStudents />} />
        <Route path="/deletedclassofstudents/:id" element={<ClassOfStudentsDeleted />} />
        
        <Route path="/subject/:id" element={<SubjectView />} />
        <Route path="/subjects" element={<SubjectList />} />
        <Route path="/createsubject" element={<SubjectCreateForm />} />
        <Route path="/updatesubject/:id" element={<SubjectUpdateForm />} />
        <Route path="/createdsubject/:id" element={<CreatedSubject />} />
        <Route path="/deletedsubject/:id" element={<SubjectDeleted />} />

        <Route path="/teacher/:id" element={<TeacherView />} />
        <Route path="/teachers" element={<TeacherList />} />
        <Route path="/createteacher" element={<TeacherCreateForm />} />
        <Route path="/updateteacher/:id" element={<TeacherUpdateForm />} />
        <Route path="/createdteacher/:id" element={<CreatedTeacher />} />
        <Route path="/deletedteacher/:id" element={<TeacherDeleted />} />
      </Routes>
    </BrowserRouter>
  );
}

import { useState, useEffect } from "react";
import StudentList from "./components/studentList";
import StudentForm from "./components/studentForm";
import StudentDetails from "./components/studentDetails";
import {
  getStudents,
  addStudent,
  deleteStudent,
  getStudent,
  updateStudent,
} from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [screen, setScreen] = useState("list");
  const [selectedStudent, setSelectedStudent] = useState(null);

  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("");

  const loadStudents = () => {
    getStudents().then((data) => setStudents(data));
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleAdd = () => {
    setSelectedStudent({ name: "", marks: "", grade: "", section: "" });
    setScreen("form");
  };

  const handleEdit = (student) => {
    setSelectedStudent(student);
    setScreen("form");
  };

  const handleDelete = async (id) => {
    await deleteStudent(id);
    alert("Deleted Successfully!");
    loadStudents();
  };

  const handleSave = async (student) => {
    if (student.id) {
      await updateStudent(student.id, student);
    } else {
      await addStudent(student);
    }
    alert("Saved Successfully!");
    loadStudents();
    setScreen("list");
  };

  const handleView = (id) => {
    getStudent(id).then((data) => {
      setSelectedStudent(data);
      setScreen("details");
    });
  };

  // -------- Search & Sorting Logic --------

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.section.toLowerCase().includes(search.toLowerCase())
  );

  filteredStudents.sort((a, b) => {
    switch (sortType) {
      case "name-asc":
        return a.name.localeCompare(b.name);
      case "name-desc":
        return b.name.localeCompare(a.name);
      case "marks-asc":
        return Number(a.marks) - Number(b.marks);
      case "marks-desc":
        return Number(b.marks) - Number(a.marks);
      default:
        return 0;
    }
  });

  return (
    <>
      {screen === "list" && (
        <StudentList
          students={filteredStudents}
          onAdd={handleAdd}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onView={handleView}
          search={search}
          onSearchChange={setSearch}
          onSortChange={setSortType}
        />
      )}

      {screen === "form" && (
        <StudentForm
          initialData={selectedStudent}
          onSubmit={handleSave}
          onCancel={() => setScreen("list")}
        />
      )}

      {screen === "details" && (
        <StudentDetails
          student={selectedStudent}
          onBack={() => setScreen("list")}
        />
      )}
    </>
  );
}

export default App;

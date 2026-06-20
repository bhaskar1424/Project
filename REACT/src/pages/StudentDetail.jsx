import { useParams } from "react-router-dom";

function StudentDetail() {
  const { rollNo } = useParams();

  const students = [
    {
      rollNo: "101",
      name: "Snehith",
      course: "B.Tech",
      year: "3rd Year"
    },
    {
      rollNo: "102",
      name: "Anjali",
      course: "B.Sc",
      year: "2nd Year"
    },
    {
      rollNo: "103",
      name: "Ravi",
      course: "BCA",
      year: "1st Year"
    }
  ];

  const student = students.find(
    (s) => s.rollNo === rollNo
  );

  if (!student) {
    return <h2>Student Not Found</h2>;
  }

  return (
    <div>
      <h1>Student Details</h1>

      <h3>Name: {student.name}</h3>
      <h3>Roll No: {student.rollNo}</h3>
      <h3>Course: {student.course}</h3>
      <h3>Year: {student.year}</h3>
    </div>
  );
}

export default StudentDetail;
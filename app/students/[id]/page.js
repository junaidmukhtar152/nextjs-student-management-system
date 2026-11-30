const students = [
  {
    id: "1",
    name: "Junaid",
    department: "Software Engineering",
  },
  {
    id: "2",
    name: "Ali",
    department: "Computer Science",
  },
  {
    id: "3",
    name: "Ahmed",
    department: "Information Technology",
  },
];

export default async function Student({ params }) {
  const { id } = await params;

  const student = students.find((item) => item.id === id);

  if (!student) {
    return <h1>Student Not Found!</h1>;
  }

  return (
    <main>
      <h1>Student Profile</h1>

      <h2>{student.name}</h2>

      <p>Student ID: {student.id}</p>

      <p>Department: {student.department}</p>
    </main>
  );
}



// What are Dynamic Routes?
// A dynamic route is a page whose URL contains a variable value.
// In Next.js, square brackets [ ] are used to create dynamic route folders.
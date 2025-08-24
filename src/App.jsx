import { useState } from "react";

const students = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" },
  { id: 4, name: "Diana" },
  { id: 5, name: "Edward" },
];

function App() {
  const [assignments, setAssignments] = useState(Array(5).fill(null));

  const availableSeats = assignments
    .map((id, i) => (id === null ? i + 1 : null))
    .filter(Boolean);
  return (
    <>
      <h2>可用座位</h2>
      <ul>
        {availableSeats.length > 0 ? (
          availableSeats.map((n) => <li key={n}>Seat {n}</li>)
        ) : (
          <li>暂无可用座位</li>
        )}
      </ul>
      <div>
        {assignments.map((studentId, index) => (
          <div key={index}>
            Seat {index + 1}:{" "}
            <select
              value={studentId || ""}
              onChange={(e) => {
                const newAssignments = [...assignments];
                newAssignments[index] = e.target.value
                  ? parseInt(e.target.value)
                  : null;
                setAssignments(newAssignments);
              }}
            >
              <option value="">未分配</option>
              {students
                .filter(
                  (student) =>
                    !assignments.includes(student.id) ||
                    student.id === studentId
                )
                .map((student) => (
                  <option key={student.id} value={student.id}>
                    {student.name}
                  </option>
                ))}
            </select>
            {studentId === null
              ? "未分配"
              : students.find((s) => s.id === studentId)?.name}
          </div>
        ))}
      </div>
      <button onClick={() => setAssignments(Array(5).fill(null))}>reset</button>
    </>
  );
}

export default App;

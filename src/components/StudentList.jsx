
import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

function StudentList() {
  const { students, favourites, addFavourite } =
    useContext(StudentContext);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">
        Student List
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">

        {students.map((student) => {
          const added = favourites.some(
            (fav) => fav.id === student.id
          );

          return (
            <div
              key={student.id}
              className="bg-white p-5 rounded-xl shadow text-center"
            >
              <h3 className="font-semibold text-lg">
                {student.name}
              </h3>

              <p className="text-gray-500 mb-4">
                Roll No: {student.id}
              </p>

              <button
                onClick={() => addFavourite(student)}
                disabled={added}
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white disabled:bg-green-500"
              >
                {added ? "✓ Added" : "Add to Favourite"}
              </button>
            </div>
          );
        })}

      </div>
    </div>
  );
}

export default StudentList;

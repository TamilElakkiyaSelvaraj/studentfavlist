
import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

function FavouriteStudent() {
  const { favourites, removeFavourite } =
    useContext(StudentContext);

  return (
    <div>
      <h1 className="text-2xl font-bold">
        Favourite Students
      </h1>

      {favourites.length === 0 ? (
        <p className="mt-6 text-gray-500">
          No favourite students added yet
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-6">

          {favourites.map((student) => (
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
                onClick={() => removeFavourite(student.id)}
                className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
              >
                Remove
              </button>
            </div>
          ))}

        </div>
      )}
    </div>
  );
}

export default FavouriteStudent;

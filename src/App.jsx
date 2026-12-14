
import { Routes, Route, Link } from "react-router-dom";

import StudentList from "./components/StudentList";
import FavouriteStudent from "./components/FavouriteStudent";
import StudentContextProvider from "./context/StudentContext";

function App() {
  return (
    <StudentContextProvider>
      <div>
        <nav className="bg-indigo-600 text-white p-4 flex gap-4">

          <Link to="/" className="hover:underline font-bold">
            Student List
          </Link>

          <Link to="/favourites" className="hover:underline font-bold">
            Favourite Students
          </Link>

        </nav>

        <div className="p-6">
          <Routes>
            <Route path="/" element={<StudentList />} />

            <Route
              path="/favourites"
              element={<FavouriteStudent />}
            />
          </Routes>
        </div>
      </div>
    </StudentContextProvider>
  );
}

export default App;


import { createContext, useState } from "react";

export const StudentContext = createContext();

const students = [
  { id: 101, name: "Sharvagan" },
  { id: 102, name: "Sharwin" },
  { id: 103, name: "Lakshitha" },
  { id: 104, name: "Krithvik" },
  { id: 105, name: "Rithwin" },
  { id: 106, name: "Bala" },
];

function StudentContextProvider({ children }) {
  const [favourites, setFavourites] = useState([]);

  const addFavourite = (student) => {
    const alreadyAdded = favourites.some(
      (fav) => fav.id === student.id
    );

    if (alreadyAdded) return;

    setFavourites([...favourites, student]);
  };

  const removeFavourite = (id) => {
    setFavourites(
      favourites.filter((fav) => fav.id !== id)
    );
  };

  return (
    <StudentContext.Provider
      value={{
        students,
        favourites,
        addFavourite,
        removeFavourite,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export default StudentContextProvider;

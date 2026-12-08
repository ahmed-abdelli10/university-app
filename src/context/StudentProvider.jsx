import { useState } from "react";
import StudentContext from "./StudentContext";
import { initialEtudiants } from "../data/student";

function StudentProvider({ children }) {
  const [etudiants, setEtudiants] = useState(initialEtudiants);

  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantAvecId = {
      ...nouvelEtudiant,
      id: Date.now(),
    };

    setEtudiants([...etudiants, etudiantAvecId]);
  }

  function supprimerEtudiant(id) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.filter((etudiant) => etudiant.id !== id),
    );
  }

  function enregistrerModification(etudiantModifie) {
    setEtudiants(
      etudiants.map((etudiant) =>
        etudiant.id === etudiantModifie.id ? etudiantModifie : etudiant,
      ),
    );
  }

  return (
    <StudentContext.Provider
      value={{
        etudiants,
        ajouterEtudiant,
        supprimerEtudiant,
        enregistrerModification,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export default StudentProvider;

import { useContext, useState } from "react";
import StudentContext from "../context/StudentContext";
import Studentcard from "../components/studentcard.jsx";
import StudentForm from "../components/StudentForm.jsx";

function Etudiants() {
  const { etudiants, ajouterEtudiant, supprimerEtudiant, enregistrerModification } =
    useContext(StudentContext);
  const [recherche, setRecherche] = useState("");
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);

  function modifierEtudiant(etudiant) {
    setEtudiantAModifier(etudiant);
  }

  const etudiantsFiltres = etudiants.filter((etudiant) =>
    etudiant.filiere.toLowerCase().includes(recherche.toLowerCase()),
  );

  return (
    <>
      <StudentForm
        key={etudiantAModifier ? etudiantAModifier.id : "nouveau"}
        onAjouterEtudiant={ajouterEtudiant}
        etudiantAModifier={etudiantAModifier}
        onModifierEtudiant={(etudiant) => {
          enregistrerModification(etudiant);
          setEtudiantAModifier(null);
        }}
      />

      <h2>Rechercher par filière</h2>

      <input
        type="text"
        placeholder="Entrez une filière"
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      {etudiantsFiltres.map((etudiant) => (
        <Studentcard
          key={etudiant.id}
          id={etudiant.id}
          etudiant={etudiant}
          nom={etudiant.nom}
          email={etudiant.email}
          tel={etudiant.tel}
          filiere={etudiant.filiere}
          annee={etudiant.annee}
          groupe={etudiant.groupe}
          ville={etudiant.ville}
          onSupprimer={supprimerEtudiant}
          onModifier={modifierEtudiant}
        />
      ))}
    </>
  );
}

export default Etudiants;

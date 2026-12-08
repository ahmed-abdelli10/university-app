import { useContext } from "react";
import { Link, useParams } from "react-router-dom";
import StudentContext from "../context/StudentContext";

function DetailEtudiant() {
  const { id } = useParams();
  const { etudiants } = useContext(StudentContext);

  const etudiant = etudiants.find((etudiant) => etudiant.id === Number(id));

  if (!etudiant) {
    return (
      <section>
        <h2>Étudiant introuvable</h2>
        <Link to="/etudiants">Retour à la liste</Link>
      </section>
    );
  }

  return (
    <section>
      <Link to="/etudiants">Retour à la liste</Link>
      <h2>Détails de l'étudiant</h2>
      {etudiant.image && <img src={etudiant.image} alt="Photo de l'étudiant" />}
      <p>Nom : {etudiant.nom}</p>
      <p>Prénom : {etudiant.prenom}</p>
      <p>Email : {etudiant.email}</p>
      <p>Téléphone : {etudiant.tel}</p>
      <p>Filière : {etudiant.filiere}</p>
      <p>Année : {etudiant.annee}</p>
      <p>Groupe : {etudiant.groupe}</p>
      <p>Ville : {etudiant.ville}</p>
    </section>
  );
}

export default DetailEtudiant;

"use client";
import StudentCard from "./StudentCard";

export default function StudentProfile({ student, onClose }) {
  return (
    <div className="modal-backdrop">
      <div className="modal-content large">
        <button className="btn-close" onClick={onClose}>X</button>
        <h2>Profil de {student.nom} {student.prenom}</h2>

        <div className="profile-info">
          <p><strong>Année académique :</strong> {student.annee_academique}</p>
          <p><strong>Formations :</strong> {student.formations.join(", ")}</p>
          <p><strong>Diplômes :</strong> {student.diplomas.join(", ")}</p>
          <p><strong>Statut :</strong> {student.statut}</p>
        </div>

        <h3>Carte Étudiant</h3>
        <StudentCard student={student} />
      </div>
    </div>
  );
}

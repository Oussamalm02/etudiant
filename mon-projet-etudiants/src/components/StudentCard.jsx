"use client";

export default function StudentCard({ student }) {
  return (
    <div className="student-card">
      <div className="card-header">
        <h4>Université XYZ</h4>
        <span>Année {student.annee_academique}</span>
      </div>
      <div className="card-body">
        <p><strong>{student.nom} {student.prenom}</strong></p>
        <p>Formation: {student.formations.join(", ")}</p>
        <p>Diplômes: {student.diplomas.join(", ")}</p>
        <p>Statut: {student.statut}</p>
      </div>
    </div>
  );
}

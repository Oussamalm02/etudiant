"use client";

export default function StudentsTable({ students, filters, onEdit, onDelete, onView }) {
  const filtered = students.filter(
    (s) =>
      (filters.formation ? s.formations.includes(filters.formation) : true) &&
      (filters.year ? s.annee_academique === filters.year : true)
  );

  return (
    <table className="table">
      <thead>
        <tr>
          <th>Nom</th>
          <th>Prénom</th>
          <th>Année</th>
          <th>Formations</th>
          <th>Diplômes</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {filtered.length === 0 && (
          <tr>
            <td colSpan="6" className="no-students">Aucun étudiant trouvé</td>
          </tr>
        )}
        {filtered.map((s, i) => (
          <tr key={i}>
            <td>{s.nom}</td>
            <td>{s.prenom}</td>
            <td>{s.annee_academique}</td>
            <td>{s.formations.join(", ")}</td>
            <td>{s.diplomas.join(", ")}</td>
            <td>
              <button className="btn-view" onClick={() => onView(s)}>👁 Voir</button>
              <button className="btn-modify" onClick={() => onEdit(s, i)}>✏ Modifier</button>
              <button className="btn-delete" onClick={() => onDelete(i)}>🗑 Supprimer</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

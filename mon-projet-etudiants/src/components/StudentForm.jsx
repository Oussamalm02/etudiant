"use client";
import { useEffect, useState } from "react";

export default function StudentFormModal({ student, onClose, onSave, formationsList, diplomasList, academicYears }) {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    annee_academique: "",
    formations: [],
    diplomas: [],
    statut: "Actif"
  });

  useEffect(() => {
    if (student) setFormData(student);
  }, [student]);

  const handleChange = (e) => {
    const { name, value, type, checked, options } = e.target;
    if (type === "checkbox") setFormData({ ...formData, [name]: checked });
    else if (type === "select-multiple") {
      const selected = Array.from(options).filter(o => o.selected).map(o => o.value);
      setFormData({ ...formData, [name]: selected });
    } else setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <button className="btn-close" onClick={onClose}>X</button>
        <h2>{student ? "Modifier l'étudiant" : "Ajouter un étudiant"}</h2>
        <form onSubmit={handleSubmit} className="student-form">
          <input name="nom" placeholder="Nom" value={formData.nom} onChange={handleChange} required />
          <input name="prenom" placeholder="Prénom" value={formData.prenom} onChange={handleChange} required />
          <select name="annee_academique" value={formData.annee_academique} onChange={handleChange} required>
            <option value="">Année académique</option>
            {academicYears.map(y => <option key={y}>{y}</option>)}
          </select>
          <select name="formations" multiple value={formData.formations} onChange={handleChange}>
            {formationsList.map(f => <option key={f}>{f}</option>)}
          </select>
          <select name="diplomas" multiple value={formData.diplomas} onChange={handleChange}>
            {diplomasList.map(d => <option key={d}>{d}</option>)}
          </select>
          <select name="statut" value={formData.statut} onChange={handleChange}>
            <option value="Actif">Actif</option>
            <option value="Suspendu">Suspendu</option>
            <option value="Diplômé">Diplômé</option>
            <option value="Désinscrit">Désinscrit</option>
          </select>
          <button type="submit" className="button-primary">{student ? "Enregistrer" : "Ajouter"}</button>
        </form>
      </div>
    </div>
  );
}

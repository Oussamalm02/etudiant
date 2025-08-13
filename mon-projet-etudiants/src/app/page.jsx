"use client";
import { useState, useRef } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import "./globals.css";
import Header from "./header";
import Footer from "./footer";

export default function Home() {
  const [students, setStudents] = useState([]);
  const [filters, setFilters] = useState({ formation: "", year: "" });
  const [showModal, setShowModal] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [formData, setFormData] = useState({
    id_etudiant: "",
    matricule: "",
    nom: "",
    prenom: "",
    date_naissance: "",
    lieu_naissance: "",
    sexe: "M",
    nationalite: "",
    email: "",
    telephone: "",
    adresse: "",
    ville: "",
    photoURL: "",
    situation_familiale: "",
    formation_actuelle: "",
    niveau: "",
    groupe: "",
    annee_academique: "",
    statut: "Actif",
    date_inscription: "",
    bourse: false,
    handicap: false,
    nom_tuteur: "",
    contact_tuteur: "",
    formations: [],
    diplomas: [],
  });
  const fileInputRef = useRef(null);

  const formationsList = ["Informatique", "Mathématiques", "Physique", "Chimie"];
  const diplomasList = ["Licence", "Master", "Doctorat", "BTS", "DUT"];
  const academicYears = ["2024-2025", "2025-2026", "2026-2027"];
  const sexes = ["M", "F"];
  const statuses = ["Actif", "Suspendu", "Diplômé", "Désinscrit"];
  const familySituations = ["Célibataire", "Marié(e)", "Divorcé(e)", "Veuf(ve)"];

  const handleChange = (e) => {
    const { name, value, type, checked, files, options } = e.target;
    if (type === "checkbox") {
      setFormData({ ...formData, [name]: checked });
    } else if (type === "select-multiple") {
      const selected = Array.from(options).filter((o) => o.selected).map((o) => o.value);
      setFormData({ ...formData, [name]: selected });
    } else if (type === "file") {
      if (files && files[0]) {
        const reader = new FileReader();
        reader.onload = () => setFormData({ ...formData, photoURL: reader.result });
        reader.readAsDataURL(files[0]);
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSaveStudent = (e) => {
    e.preventDefault();
    const student = { ...formData };

    if (editIndex !== null) {
      const updated = [...students];
      updated[editIndex] = student;
      setStudents(updated);
      setEditIndex(null);
    } else {
      setStudents((prev) => [...prev, student]);
    }

    // reset form
    setFormData({
      id_etudiant: "",
      matricule: "",
      nom: "",
      prenom: "",
      date_naissance: "",
      lieu_naissance: "",
      sexe: "M",
      nationalite: "",
      email: "",
      telephone: "",
      adresse: "",
      ville: "",
      photoURL: "",
      situation_familiale: "",
      formation_actuelle: "",
      niveau: "",
      groupe: "",
      annee_academique: "",
      statut: "Actif",
      date_inscription: "",
      bourse: false,
      handicap: false,
      nom_tuteur: "",
      contact_tuteur: "",
      formations: [],
      diplomas: [],
    });

    setShowModal(false);
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      const data = new Uint8Array(evt.target.result);
      const workbook = XLSX.read(data, { type: "array" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const json = XLSX.utils.sheet_to_json(sheet, { defval: "" });
      setStudents(
        json.map((s) => ({
          ...s,
          formations: s.formations ? s.formations.split(",").map((f) => f.trim()) : [],
          diplomas: s.diplomas ? s.diplomas.split(",").map((d) => d.trim()) : [],
        }))
      );
    };
    reader.readAsArrayBuffer(file);
  };

  const handleExport = () => {
    const worksheet = XLSX.utils.json_to_sheet(students);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Etudiants");
    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    saveAs(new Blob([excelBuffer]), "etudiants.xlsx");
  };

  const handleDelete = (i) => setStudents(students.filter((_, index) => index !== i));

  const filtered = students.filter(
    (s) =>
      (filters.formation ? s.formations.includes(filters.formation) : true) &&
      (filters.year ? s.annee_academique === filters.year : true)
  );

  return (
  
    <div className="container">
      {/* Filtres */}
      <div className="filters">
        <select
          onChange={(e) => setFilters({ ...filters, formation: e.target.value })}
          value={filters.formation}
          className="select"
        >
          <option value="">Filtrer par formation</option>
          {formationsList.map((f) => (
            <option key={f}>{f}</option>
          ))}
        </select>
        <select
          onChange={(e) => setFilters({ ...filters, year: e.target.value })}
          value={filters.year}
          className="select"
        >
          <option value="">Filtrer par année</option>
          {academicYears.map((y) => (
            <option key={y}>{y}</option>
          ))}
        </select>
      </div>

      {/* Tableau étudiants */}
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
              <td colSpan="6" className="no-students">
                Aucun étudiant trouvé
              </td>
            </tr>
          )}
          {filtered.map((s, i) => (
            <tr key={i} onClick={() => setSelectedStudent(s)}>
              <td>{s.nom}</td>
              <td>{s.prenom}</td>
              <td>{s.annee_academique}</td>
              <td>{s.formations.join(", ")}</td>
              <td>{s.diplomas.join(", ")}</td>
              <td>
                <button
                  className="btn-modify"
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditIndex(i);
                    setFormData(s);
                    setShowModal(true);
                  }}
                >
                  Modifier
                </button>
                <button
                  className="btn-delete"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(i);
                  }}
                >
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Boutons Import/Export et Ajouter */}
      <div className="btn-container">
        <input type="file" accept=".xlsx, .xls" ref={fileInputRef} style={{ display: "none" }} onChange={handleImport} />
        <button className="btn-file" onClick={() => fileInputRef.current.click()}>Importer Excel</button>
        <button className="btn-file" onClick={handleExport}>Exporter Excel</button>
        <button className="button-add-row" onClick={() => { setShowModal(true); setEditIndex(null); }}>+ Ajouter un étudiant</button>
      </div>

      {/* Modal formulaire */}
      {showModal && (
        <div className="modal-backdrop">
          <div className="modal-content">
            <button className="btn-close" onClick={() => setShowModal(false)}>X</button>
            <h2>{editIndex !== null ? "Modifier étudiant" : "Ajouter étudiant"}</h2>
            <form onSubmit={handleSaveStudent} className="student-form">
              <label>ID Étudiant</label>
              <input name="id_etudiant" value={formData.id_etudiant} onChange={handleChange} required />
              
              <label>Matricule</label>
              <input name="matricule" value={formData.matricule} onChange={handleChange} required />

              <label>Nom</label>
              <input name="nom" value={formData.nom} onChange={handleChange} required />

              <label>Prénom</label>
              <input name="prenom" value={formData.prenom} onChange={handleChange} required />

              <label>Date de naissance</label>
              <input type="date" name="date_naissance" value={formData.date_naissance} onChange={handleChange} required />

              <label>Lieu de naissance</label>
              <input name="lieu_naissance" value={formData.lieu_naissance} onChange={handleChange} required />

              <label>Sexe</label>
              <select name="sexe" value={formData.sexe} onChange={handleChange}>
                {sexes.map((s) => <option key={s}>{s}</option>)}
              </select>

              <label>Nationalité</label>
              <input name="nationalite" value={formData.nationalite} onChange={handleChange} />

              <label>Email</label>
              <input name="email" value={formData.email} onChange={handleChange} />

              <label>Téléphone</label>
              <input name="telephone" value={formData.telephone} onChange={handleChange} />

              <label>Adresse</label>
              <input name="adresse" value={formData.adresse} onChange={handleChange} />

              <label>Ville</label>
              <input name="ville" value={formData.ville} onChange={handleChange} />

              <label>Photo</label>
              <input type="file" accept="image/*" onChange={handleChange} />
              {formData.photoURL && (
                <div className="photo-preview">
                  <img src={formData.photoURL} alt="Photo" />
                  <button type="button" onClick={() => setFormData({ ...formData, photoURL: "" })}>Supprimer la photo</button>
                </div>
              )}

              <label>Situation familiale</label>
              <select name="situation_familiale" value={formData.situation_familiale} onChange={handleChange}>
                <option value="">Sélectionner</option>
                {familySituations.map((s) => <option key={s}>{s}</option>)}
              </select>

              <label>Formation actuelle</label>
              <select name="formation_actuelle" value={formData.formation_actuelle} onChange={handleChange}>
                <option value="">Sélectionner</option>
                {formationsList.map((f) => <option key={f}>{f}</option>)}
              </select>

              <label>Niveau</label>
              <input name="niveau" value={formData.niveau} onChange={handleChange} />

              <label>Groupe</label>
              <input name="groupe" value={formData.groupe} onChange={handleChange} />

              <label>Année académique</label>
              <select name="annee_academique" value={formData.annee_academique} onChange={handleChange}>
                <option value="">Sélectionner</option>
                {academicYears.map((y) => <option key={y}>{y}</option>)}
              </select>

              <label>Statut</label>
              <select name="statut" value={formData.statut} onChange={handleChange}>
                {statuses.map((s) => <option key={s}>{s}</option>)}
              </select>

              <label>Date d'inscription</label>
              <input type="date" name="date_inscription" value={formData.date_inscription} onChange={handleChange} />

              <label>Boursier <input type="checkbox" name="bourse" checked={formData.bourse} onChange={handleChange} /></label>
              <label>Handicap <input type="checkbox" name="handicap" checked={formData.handicap} onChange={handleChange} /></label>

              <label>Nom tuteur</label>
              <input name="nom_tuteur" value={formData.nom_tuteur} onChange={handleChange} />

              <label>Contact tuteur</label>
              <input name="contact_tuteur" value={formData.contact_tuteur} onChange={handleChange} />

              <label>Formations multiples</label>
              <select name="formations" multiple value={formData.formations} onChange={handleChange}>
                {formationsList.map((f) => <option key={f}>{f}</option>)}
              </select>
                                                                                              
              <label>Diplômes multiples</label>
              <select name="diplomas" multiple value={formData.diplomas} onChange={handleChange}>
                {diplomasList.map((d) => <option key={d}>{d}</option>)}
              </select>

              <div className="modal-actions">
                <button type="submit">{editIndex !== null ? "Enregistrer" : "Ajouter"}</button>
                <button type="button" onClick={() => setShowModal(false)}>Annuler</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Profil étudiant */}
      {selectedStudent && (
        <div className="profile">
          <button className="btn-close" onClick={() => setSelectedStudent(null)}>X</button>
          <h2>{selectedStudent.nom} {selectedStudent.prenom}</h2>
          {selectedStudent.photoURL && <img src={selectedStudent.photoURL} alt="Photo" className="profile-photo" />}
          <p><strong>Matricule:</strong> {selectedStudent.matricule}</p>
          <p><strong>Date de naissance:</strong> {selectedStudent.date_naissance}</p>
          <p><strong>Formation:</strong> {selectedStudent.formation_actuelle}</p>
          <p><strong>Niveau:</strong> {selectedStudent.niveau}</p>
          <p><strong>Année Académique:</strong> {selectedStudent.annee_academique}</p>
          <button className="btn-card">Générer Carte Scolaire</button>
        </div>
      )}
    </div>
  
  );
}

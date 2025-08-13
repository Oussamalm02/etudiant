"use client";

import React, { useState, useMemo, useEffect } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import jsPDF from "jspdf";

export default function StudentsManager() {
  // Données initiales formations et diplômes
  const [formations, setFormations] = useState([
    { id: "f1", name: "Informatique" },
    { id: "f2", name: "Génie Civil" },
    { id: "f3", name: "Management" },
  ]);
  const [diplomas, setDiplomas] = useState([
    { id: "d1", name: "Licence" },
    { id: "d2", name: "Master" },
    { id: "d3", name: "Doctorat" },
  ]);

  // Étudiants
  const [students, setStudents] = useState([]);

  // États UI
  const [filterFormation, setFilterFormation] = useState("");
  const [filterYear, setFilterYear] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editStudent, setEditStudent] = useState(null);

  // Formulaire données temporaires
  const initialForm = {
    matricule: "",
    nom: "",
    prenom: "",
    annee_academique: "",
    formations_ids: [],
    diplomas_ids: [],
    photo: "",
  };
  const [formData, setFormData] = useState(initialForm);

  // Filtrer étudiants par formation + année
  const filteredStudents = useMemo(() => {
    return students.filter((s) => {
      const matchFormation = filterFormation
        ? s.formations_ids.includes(filterFormation)
        : true;
      const matchYear = filterYear ? s.annee_academique === filterYear : true;
      return matchFormation && matchYear;
    });
  }, [students, filterFormation, filterYear]);

  // Ouvrir formulaire ajout / modif
  function openForm(student = null) {
    if (student) {
      setEditStudent(student);
      setFormData(student);
    } else {
      setEditStudent(null);
      setFormData(initialForm);
    }
    setShowForm(true);
  }

  // Fermer formulaire
  function closeForm() {
    setShowForm(false);
    setEditStudent(null);
    setFormData(initialForm);
  }

  // Gérer changements formulaire
  function handleChange(e) {
    const { name, value, type, checked, options } = e.target;
    if (type === "select-multiple") {
      const values = Array.from(options)
        .filter((o) => o.selected)
        .map((o) => o.value);
      setFormData((prev) => ({ ...prev, [name]: values }));
    } else if (type === "checkbox") {
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  }

  // Enregistrer étudiant (ajout ou modif)
  function saveStudent(e) {
    e.preventDefault();
    if (editStudent) {
      // Modification
      setStudents((prev) =>
        prev.map((s) => (s.matricule === editStudent.matricule ? formData : s))
      );
      if (selectedStudent?.matricule === editStudent.matricule) {
        setSelectedStudent(formData);
      }
    } else {
      // Ajout, génère un matricule simple unique
      const newMatricule = `M${Date.now()}`;
      setStudents((prev) => [...prev, { ...formData, matricule: newMatricule }]);
    }
    closeForm();
  }

  // Supprimer étudiant
  function deleteStudent(matricule) {
    if (confirm("Voulez-vous vraiment supprimer cet étudiant ?")) {
      setStudents((prev) => prev.filter((s) => s.matricule !== matricule));
      if (selectedStudent?.matricule === matricule) setSelectedStudent(null);
    }
  }

  // Import Excel
  function importExcel(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const data = new Uint8Array(evt.target.result);
      const workbook = XLSX.read(data, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet);

      const importedStudents = jsonData.map((row, i) => ({
        matricule: row.matricule || `imp-${Date.now()}-${i}`,
        nom: row.nom || "",
        prenom: row.prenom || "",
        annee_academique: row.annee_academique || "",
        formations_ids: row.formations
          ? row.formations.split(",").map((f) => f.trim())
          : [],
        diplomas_ids: row.diplomas
          ? row.diplomas.split(",").map((d) => d.trim())
          : [],
        photo: "", // pas importé ici
      }));

      setStudents((prev) => [...prev, ...importedStudents]);
    };
    reader.readAsArrayBuffer(file);
    e.target.value = null;
  }

  // Export Excel
  function exportExcel() {
    const data = students.map((s) => ({
      matricule: s.matricule,
      nom: s.nom,
      prenom: s.prenom,
      annee_academique: s.annee_academique,
      formations: s.formations_ids.join(", "),
      diplomas: s.diplomas_ids.join(", "),
    }));
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Etudiants");
    const wbout = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const blob = new Blob([wbout], { type: "application/octet-stream" });
    saveAs(blob, "etudiants.xlsx");
  }

  // Générer carte scolaire PDF
  function generateCardPDF(student) {
    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text("Carte Scolaire", 20, 20);

    doc.setFontSize(12);
    doc.text(`Nom : ${student.nom}`, 20, 40);
    doc.text(`Prénom : ${student.prenom}`, 20, 50);
    doc.text(`Matricule : ${student.matricule}`, 20, 60);
    doc.text(`Année académique : ${student.annee_academique}`, 20, 70);

    doc.text(
      `Formation(s) : ${student.formations_ids
        .map((fid) => formations.find((f) => f.id === fid)?.name || fid)
        .join(", ")}`,
      20,
      80
    );

    doc.text(
      `Diplôme(s) : ${student.diplomas_ids
        .map((did) => diplomas.find((d) => d.id === did)?.name || did)
        .join(", ")}`,
      20,
      90
    );

    doc.save(`carte_${student.matricule}.pdf`);
  }

  return (
    <div className="p-6 max-w-7xl mx-auto font-sans">
      <h1 className="text-3xl font-bold mb-6 text-center">Gestion des Étudiants</h1>

      {/* Barre outils */}
      <div className="flex flex-wrap gap-3 mb-6 justify-center">
        <button
          onClick={() => openForm()}
          className="px-5 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
        >
          + Ajouter étudiant
        </button>

        <label className="cursor-pointer px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
          Importer Excel
          <input
            type="file"
            accept=".xlsx, .xls"
            onChange={importExcel}
            className="hidden"
          />
        </label>

        <button
          onClick={exportExcel}
          className="px-5 py-2 bg-blue-800 text-white rounded hover:bg-blue-900 transition"
        >
          Exporter Excel
        </button>

        <select
          value={filterFormation}
          onChange={(e) => setFilterFormation(e.target.value)}
          className="border rounded px-3 py-2"
        >
          <option value="">Filtrer par formation</option>
          {formations.map((f) => (
            <option key={f.id} value={f.id}>
              {f.name}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Filtrer par année académique"
          value={filterYear}
          onChange={(e) => setFilterYear(e.target.value)}
          className="border rounded px-3 py-2 max-w-[150px]"
        />
      </div>

      <div className="flex gap-6">
        {/* Liste étudiants */}
        <div className="w-1/2 border rounded p-4 max-h-[75vh] overflow-auto">
          {filteredStudents.length === 0 ? (
            <p className="text-center text-gray-500 mt-12">Aucun étudiant trouvé.</p>
          ) : (
            filteredStudents.map((s) => (
              <div
                key={s.matricule}
                onClick={() => setSelectedStudent(s)}
                className={`cursor-pointer p-3 rounded mb-2 flex justify-between items-center
                  ${
                    selectedStudent?.matricule === s.matricule
                      ? "bg-blue-200"
                      : "hover:bg-gray-100"
                  }`}
              >
                <div>
                  <div className="font-semibold text-lg">{s.nom} {s.prenom}</div>
                  <div className="text-sm text-gray-600">{s.matricule}</div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openForm(s);
                    }}
                    className="text-yellow-600 hover:text-yellow-900"
                  >
                    Modifier
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteStudent(s.matricule);
                    }}
                    className="text-red-600 hover:text-red-900"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Profil étudiant */}
        <div className="w-1/2 border rounded p-6 max-h-[75vh] overflow-auto bg-white">
          {selectedStudent ? (
            <>
              <h2 className="text-2xl font-bold mb-4">{selectedStudent.nom} {selectedStudent.prenom}</h2>

              {/* Photo ou placeholder */}
              {selectedStudent.photo ? (
                <img
                  src={selectedStudent.photo}
                  alt="Photo étudiant"
                  className="w-48 h-48 rounded-full object-cover mb-4"
                />
              ) : (
                <div className="w-48 h-48 rounded-full bg-gray-300 mb-4 flex items-center justify-center text-gray-600">
                  Photo
                </div>
              )}

              <p><strong>Matricule :</strong> {selectedStudent.matricule}</p>
              <p><strong>Année académique :</strong> {selectedStudent.annee_academique}</p>

              <p className="mt-3 font-semibold">Formation(s) :</p>
              <ul className="list-disc pl-6">
                {selectedStudent.formations_ids.map((fid) => (
                  <li key={fid}>{formations.find((f) => f.id === fid)?.name || fid}</li>
                ))}
              </ul>

              <p className="mt-3 font-semibold">Diplôme(s) :</p>
              <ul className="list-disc pl-6">
                {selectedStudent.diplomas_ids.map((did) => (
                  <li key={did}>{diplomas.find((d) => d.id === did)?.name || did}</li>
                ))}
              </ul>

              <button
                onClick={() => generateCardPDF(selectedStudent)}
                className="mt-6 px-5 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition"
              >
                Générer carte scolaire PDF
              </button>
            </>
          ) : (
            <p className="text-center text-gray-500 mt-20">Sélectionnez un étudiant pour voir le profil</p>
          )}
        </div>
      </div>

      {/* Modal formulaire */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
          <form
            onSubmit={saveStudent}
            className="bg-white rounded shadow-lg p-6 w-full max-w-lg max-h-[90vh] overflow-auto"
          >
            <h2 className="text-xl font-bold mb-4">{editStudent ? "Modifier étudiant" : "Ajouter étudiant"}</h2>

            <label className="block mb-3">
              Matricule : <span className="italic text-gray-400">{editStudent ? formData.matricule : "sera généré automatiquement"}</span>
            </label>

            <input
              type="text"
              name="nom"
              placeholder="Nom"
              value={formData.nom}
              onChange={handleChange}
              required
              className="border rounded px-3 py-2 mb-3 w-full"
            />
            <input
              type="text"
              name="prenom"
              placeholder="Prénom"
              value={formData.prenom}
              onChange={handleChange}
              required
              className="border rounded px-3 py-2 mb-3 w-full"
            />
            <input
              type="text"
              name="annee_academique"
              placeholder="Année académique"
              value={formData.annee_academique}
              onChange={handleChange}
              className="border rounded px-3 py-2 mb-3 w-full"
            />

            <label className="block mb-3">
              Formation(s) (Ctrl + clic pour plusieurs)
              <select
                multiple
                name="formations_ids"
                value={formData.formations_ids}
                onChange={handleChange}
                className="border rounded px-3 py-2 w-full"
                size={formations.length > 3 ? 4 : formations.length}
              >
                {formations.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block mb-3">
              Diplôme(s) (Ctrl + clic pour plusieurs)
              <select
                multiple
                name="diplomas_ids"
                value={formData.diplomas_ids}
                onChange={handleChange}
                className="border rounded px-3 py-2 w-full"
                size={diplomas.length > 3 ? 4 : diplomas.length}
              >
                {diplomas.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block mb-3">
              URL Photo (optionnel)
              <input
                type="url"
                name="photo"
                placeholder="https://exemple.com/photo.jpg"
                value={formData.photo}
                onChange={handleChange}
                className="border rounded px-3 py-2 w-full"
              />
            </label>

            <div className="flex justify-end gap-4 mt-6">
              <button
                type="button"
                onClick={closeForm}
                className="px-4 py-2 border rounded hover:bg-gray-100"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Enregistrer
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

"use client";

export default function ButtonsBar({ onAdd, onImport, onExport }) {
  return (
    <div className="btn-container">
      <button className="button-primary" onClick={onAdd}>Ajouter un étudiant</button>
      <button className="btn-file" onClick={onImport}>Importer Excel</button>
      <button className="btn-file" onClick={onExport}>Exporter Excel</button>
    </div>
  );
}

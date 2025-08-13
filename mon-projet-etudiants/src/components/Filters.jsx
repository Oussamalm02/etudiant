"use client";

export default function Filters({ filters, setFilters, formationsList, academicYears }) {
  return (
    <div className="filters">
      <select
        value={filters.formation}
        onChange={(e) => setFilters({ ...filters, formation: e.target.value })}
        className="select"
      >
        <option value="">Filtrer par formation</option>
        {formationsList.map((f) => <option key={f}>{f}</option>)}
      </select>

      <select
        value={filters.year}
        onChange={(e) => setFilters({ ...filters, year: e.target.value })}
        className="select"
      >
        <option value="">Filtrer par année</option>
        {academicYears.map((y) => <option key={y}>{y}</option>)}
      </select>
    </div>
  );
}

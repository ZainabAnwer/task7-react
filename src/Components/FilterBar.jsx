import React from 'react';

const FilterBar = ({ selected, onFilterChange }) => {
  return (
    <div className="filter-bar">
      <label>Filter: </label>
      <select value={selected} onChange={e => onFilterChange(e.target.value)}>
        <option value="All">All</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>
    </div>
  );
};

export default FilterBar;

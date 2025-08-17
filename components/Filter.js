import React from "react";

const Filter = ({ titleFilter, setTitleFilter, rateFilter, setRateFilter }) => {
  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Search by title..."
        value={titleFilter}
        onChange={(e) => setTitleFilter(e.target.value)}
        style={{ marginRight: "10px" }}
      />
      <input
        type="number"
        placeholder="Minimum rating..."
        value={rateFilter}
        onChange={(e) => setRateFilter(e.target.value)}
        min="0"
        max="5"
      />
    </div>
  );
};

export default Filter;

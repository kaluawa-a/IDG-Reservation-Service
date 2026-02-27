import { useState } from "react";
import "./Guest.css";
export function InLineSort({ setSortBy, sortItem, sortBy }) {
  const isActive = sortBy?.field === sortItem;
  const isAscending = sortBy?.direction === "ascending";

  const handleToggle = () => {
    if (!isActive) {
      setSortBy({ field: sortItem, direction: "ascending" });
    } else {
      setSortBy({
        field: sortItem,
        direction: isAscending ? "descending" : "ascending",
      });
    }
  };

  return (
    <button className="inLineSort" id="sort" onClick={handleToggle}>
      {isActive ? (isAscending ? "↑" : "↓") : "↕"}
    </button>
  );
}

export function sortResults(results, sortBy) {
  if (!sortBy?.field) return results;

  const { field, direction } = sortBy;

  return results.sort((a, b) => {
    let comparison = 0;

    if (field === "availability") {
      comparison = a.availability - b.availability;
    } else if (field === "req_date" || field === "last_calibration_date") {
      // Handle req_date sorting - put empty values at the bottom
      const aDate = a[field] || "";
      const bDate = b[field] || "";

      if (aDate === "" && bDate !== "") return 1; // a goes to bottom
      if (aDate !== "" && bDate === "") return -1; // b goes to bottom
      if (aDate === "" && bDate === "") return 0; // both empty, maintain order

      // Both have dates, compare them
      comparison = new Date(aDate) - new Date(bDate);
    } else {
      comparison = a[field]?.localeCompare?.(b[field]) ?? 0;
    }

    return direction === "ascending" ? comparison : -comparison;
  });
}

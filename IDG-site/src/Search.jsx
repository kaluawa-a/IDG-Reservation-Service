import { useState, useEffect, useMemo } from "react";
import "./Search.css";
import "./Guest.css";
import { sortResults } from "./Sort-Search";
import SearchList from "./Search-List";
import PopModal from "./PopUp";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

/**
 * Search Component - Core component for displaying and managing tool data
 *
 * This component serves multiple purposes depending on the 'info' prop:
 * - "guestInventory": Shows available tools for guest users to request
 * - "inventory": Shows all tools for admin management
 * - "Requests": Shows pending requests for admin approval/denial
 *
 * Key Features:
 * - Real-time search and filtering
 * - Sortable data columns
 * - Debounced search input
 * - Different view modes for different user types
 * - Integration with popup forms for actions
 */
function Search({ data, info, onRequest, waitlist }) {
  const { t } = useTranslation();
  // Determine which column to sort by based on the view type
  const isInventory =
    info === "inventory" || info === "guestInventory"
      ? "tool_name"
      : "approved";
  const isRequests = info === "Requests";

  // State management for search, sorting, and data updates
  const [searchItem, setSearchItem] = useState("");
  const [sortBy, setSortBy] = useState(isRequests ? "req_date" : isInventory);
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [update, setUpdate] = useState(data);

  const navigate = useNavigate();

  // Navigation handler to history page
  const handleLogout = () => {
    navigate("/History");
  };

  /**
   * Debounced Search Implementation
   *
   * Delays the actual search execution by 300ms after the user stops typing.
   * This improves performance by reducing unnecessary filtering operations
   * while the user is still actively typing.
   */
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchItem);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchItem]);

  /**
   * Filtered and Sorted Results
   *
   * Uses useMemo to optimize performance by only recalculating when
   * search term or sort column changes. Filters data based on:
   * - First name, email, or tool name (case-insensitive)
   * - Applies sorting based on the selected column
   */
  const filteredResults = useMemo(() => {
    let results = data;

    if (debouncedSearch) {
      results = results.filter(
        (item) =>
          (item.first_name &&
            item.first_name
              .toLowerCase()
              .includes(debouncedSearch.toLowerCase())) ||
          (item.email &&
            item.email.toLowerCase().includes(debouncedSearch.toLowerCase())) ||
          (item.tool_name &&
            item.tool_name
              .toLowerCase()
              .includes(debouncedSearch.toLowerCase()))
      );
    }

    return sortResults(results, sortBy);
  }, [debouncedSearch, sortBy]);

  // Constants for different view types
  const requestHistory = "reqHistory";
  const limitReqHistory = "limitHistory";

  // Search input handler
  const handleInput = (e) => {
    setSearchItem(e.target.value);
  };

  /**
   * Approve Request Handler (Currently commented out - see below for working version)
   *
   * This function was intended to approve tool requests but has a bug:
   * it modifies the array in place instead of creating a new array,
   * which can cause React rendering issues.
   */
  const handleApprove = (itemToAction) => {
    const updated = update.map((item) =>
      item._id === itemToAction._id ? (item.approved = "true") : item
    );
    setUpdate(updated);
  };

  /**
   * Deny Request Handler (Currently commented out - see below for working version)
   *
   * This function has the same issue as handleApprove - it modifies
   * the array in place instead of creating a new array.
   */
  const handleDeny = (itemToAction) => {
    const updated = update.map((item) =>
      item._id === itemToAction._id ? (item.approved = "false") : item
    );
    setUpdate(updated);
  };

  {
    /*
     * WORKING VERSION - These functions properly handle request approval/denial
     *
     * The commented functions above have bugs. These working versions:
     * 1. Make proper API calls to update the database
     * 2. Create new arrays instead of modifying existing ones
     * 3. Handle errors gracefully
     * 4. Update local state correctly
     *
     * To use these, uncomment them and remove the broken versions above.
     */
    const handleApprove = async (itemToAction) => {
      try {
        const response = await fetch(
          `http://localhost:5050/tool/${itemToAction._id}`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ approved: "true" }),
          }
        );

        const updatedItem = await response.json();

        const updated = update.map((item) =>
          item._id === itemToAction._id ? { ...item, approved: "true" } : item
        );
        setUpdate(updated);
      } catch (error) {
        console.error("Error approving item:", error);
      }
    };
    const handleDeny = async (itemToAction) => {
      try {
        const response = await fetch(
          `http://localhost:5050/tool/${itemToAction._id}`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ approved: "false" }),
          }
        );

        const updatedItem = await response.json();

        const updated = update.map((item) =>
          item._id === itemToAction._id ? { ...item, approved: "false" } : item
        );
        setUpdate(updated);
      } catch (error) {
        console.error("Error denying item:", error);
      }
    };
  }

  if (info === "Inventory") {
    return (
      <div className="table_section">
        <div className="inventory_header">
          <h3>{t("inventory")}</h3>
          <PopModal popupType={t("add")} />
        </div>
        <div id="CloseSearch">
          <input
            type="text"
            value={searchItem}
            onChange={handleInput}
            placeholder={t("search")}
          />
          {searchItem && <button onClick={() => setSearchItem("")}>x</button>}
        </div>
        <br />
        <SearchList filteredResults={filteredResults} tableFilter={info} />
      </div>
    );
  } else if (info === "guestInventory") {
    return (
      <>
        <div id="CloseSearch">
          <div className="top_section">
            <div className="header_content">
              <input
                type="text"
                value={searchItem}
                onChange={handleInput}
                placeholder={t("search")}
              />
              {searchItem && (
                <button onClick={() => setSearchItem("")}>x</button>
              )}
            </div>
          </div>
        </div>
        <br />
        <SearchList
          filteredResults={filteredResults}
          tableFilter={info}
          onRequest={onRequest}
          waitlist={waitlist}
        />
      </>
    );
  } else if (info === requestHistory) {
    return (
      <>
        <div id="CloseSearch">
          <div className="top_section">
            <div className="header_content">
              <input
                type="text"
                value={searchItem}
                onChange={handleInput}
                placeholder={t("search")}
              />
              {searchItem && (
                <button onClick={() => setSearchItem("")}>x</button>
              )}
            </div>
          </div>
        </div>
        <br />
        <SearchList filteredResults={filteredResults} tableFilter={info} />
      </>
    );
  }

  return (
    <div className="table_section">
      <div id="CloseSearch">
        <div className="top_section">
          <div className="header_content">
            <input
              type="text"
              value={searchItem}
              onChange={handleInput}
              placeholder={t("search")}
            />
            {searchItem && <button onClick={() => setSearchItem("")}>x</button>}
          </div>
        </div>
        <h3>{t("pending")}</h3>
        <SearchList
          filteredResults={filteredResults}
          onApprove={handleApprove}
          onDeny={handleDeny}
        />
        <br /> <br />
        <br />
        <div className="req_his">
          <h3>{t("reqhistory")}</h3>
          <div className="view_all">
            <button onClick={handleLogout}>{t("viewall")}</button>
          </div>
        </div>
        <SearchList
          filteredResults={filteredResults}
          tableFilter={limitReqHistory}
        />
        <br />
      </div>
    </div>
  );
}

export default Search;

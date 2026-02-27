import "./Guest.css";
import Search from "./Search";
import { useEffect, useState } from "react";
import { apiGet, apiSend } from "./api";
import { Link, useNavigate } from "react-router-dom";
import { deepNoNull, normalizeTool } from "./utils/sanitize";
import { useTranslation } from "react-i18next";
import { LanguageChange } from "./lang-helper";

/**
 * Guest Component - Landing page for tool inventory and request system
 *
 * This component serves as the main entry point for users who want to:
 * - Browse available tools in the inventory
 * - Submit tool requests with pickup/return dates
 * - View tool availability status
 *
 * Key Features:
 * - Displays all tools in a searchable table
 * - Handles tool request submissions
 * - Updates tool availability after requests
 * - Provides navigation to admin login
 */
function Guest() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  // Navigation handler to redirect to admin login page
  const handleLogin = () => {
    navigate("/Login");
  };

  // State management for tools, loading status, and error handling
  const [tools, setTools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  // Fetch all tools from the database on component mount
  useEffect(() => {
    (async () => {
      try {
        const data = await apiGet("/tool/");
        // Clean and normalize the data to handle null values and standardize format
        const noNull = deepNoNull(data);
        const clean = (Array.isArray(noNull) ? noNull : []).map(normalizeTool);
        setTools(clean);
      } catch (e) {
        setErr(String(e));
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  /**
   * Tool Request Handler - Processes tool requests from the popup form
   *
   * This function is called when a user submits a tool request and:
   * 1. Updates the tool's status in the database
   * 2. Modifies the local state to reflect changes immediately
   * 3. Implements the business logic for tool requests
   *
   * @param {string} toolId - The unique identifier of the requested tool
   * @param {Object} renter - User information from the request form
   * @param {string} renter.first_name - User's first name
   * @param {string} renter.last_name - User's last name
   * @param {string} renter.email - User's email address
   * @param {string} renter.pickup_date - Requested pickup date
   * @param {string} renter.return_date - Requested return date
   * @param {string} renter.req_date - Date when request was submitted
   */
  async function handleRequest(toolId, renter) {
    // Prepare the updated tool data with request information
    const updated = {
      ...renter,
      requested: true, // Mark tool as requested
      approved: "pending", // Set approval status to pending
      availability: false, // Mark tool as unavailable during request
      req_date: renter.req_date,
    };

    // Send update to database
    await apiSend(`/tool/${toolId}`, "PATCH", updated);

    // Update local state to reflect changes immediately (optimistic update)
    setTools((prev) =>
      prev.map((t) => (t._id === toolId ? { ...t, ...updated } : t))
    );
  }

  async function handleWaitlist(toolId, renter) {
    const waitlistEntry = {
      ...renter,
      waitlisted: true,
      waitlist_date: new Date().toISOString(),
    };

    try {
      await apiSend(`/tool/${toolId}`, "PATCH", waitlistEntry);
      setTools((prev) =>
        prev.map((t) => (t._id === toolId ? { ...t, ...waitlistEntry } : t))
      );
    } catch (e) {
      console.error("Waitlist error:", e);
    }
  }

  // Loading and error state handling
  if (loading) return <div>{t("loadingpage")}</div>;
  if (err) return <div className="text-red-600">Error: {err}</div>;

  return (
    <div className="container">
      {/* Header section with logos and navigation */}
      <div className="top_section">
        <img src="/logo_idg.png" alt="Logo" className="corner_logo" />
        <img src="/CAE.svg" alt="CAE" className="cae_logo" />
        <div id="lang-selector">{LanguageChange}</div>
        <div className="header_content">
          <h2>{t("greeting")}</h2>
          <div className="under1"></div>
        </div>
        <div className="Login">
          <button onClick={handleLogin}>
            {t("adminlogin")}
            {/*Admin*/}
          </button>
        </div>
      </div>

      {/* Main content section with tool inventory table */}
      <div className="bottom_section">
        <div className="table_section">
          {/* Search component handles tool display, filtering, and request functionality */}
          <Search
            data={tools}
            info={"guestInventory"}
            onRequest={handleRequest}
            onWaitlist={handleWaitlist}
          />
        </div>
      </div>
    </div>
  );
}

export default Guest;

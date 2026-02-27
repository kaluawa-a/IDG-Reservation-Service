import { useEffect, useState } from "react";
import "./Guest.css";
import admin_profile from "./assets/admin_profile.png";
import { apiGet, apiSend } from "./api";
import Search from "./Search";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LanguageChange } from "./lang-helper";

const itemList = true;

/**
 * Admin Component - Administrative dashboard for tool management
 *
 * This component provides administrators with full control over:
 * - Viewing all tools and their current status
 * - Approving or denying pending tool requests
 * - Managing tool inventory and availability
 * - Real-time updates when changes are made through popups
 *
 * Key Features:
 * - Real-time synchronization with database changes
 * - Request approval/denial workflow
 * - Comprehensive tool status overview
 * - Event-driven updates for seamless user experience
 */
function Admin() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  // Navigation handler to return to guest page
  const handleLogout = () => {
    navigate("/");
  };

  // State management for tools, loading status, and error handling
  const [tools, setTools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  // Initial data fetch on component mount
  useEffect(() => {
    (async () => {
      try {
        const data = await apiGet("/tool");
        setTools(data);
      } catch (e) {
        setErr(String(e));
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  /**
   * Real-time Update Handler - Listens for database changes from popup components
   *
   * This system ensures that when tools are added, deleted, or modified through
   * popup forms, the admin table updates immediately without requiring a page refresh.
   *
   * Event Types:
   * - 'added': New tool created (receives full tool data)
   * - 'deleted': Tool removed (receives tool ID)
   * - 'updated': Tool modified (receives tool ID and changes)
   */
  useEffect(() => {
    function onToolsChanged(e) {
      const { id, changes, action, payload } = e.detail || {};

      if (action === "added" && payload) {
        // Add the new tool to the local state with the actual database data
        setTools((prev) => [...prev, payload]);
      } else if (action === "deleted" && id) {
        // Remove the deleted tool from local state
        setTools((prev) => prev.filter((t) => t._id !== id));
      } else if (id && changes) {
        // Handle existing tool updates
        setTools((prev) =>
          prev.map((t) => (t._id === id ? { ...t, ...changes } : t))
        );
      }
    }
    window.addEventListener("tools:changed", onToolsChanged);
    return () => window.removeEventListener("tools:changed", onToolsChanged);
  }, []);

  /**
   * Approve Request Handler - Approves a pending tool request
   *
   * When an admin approves a request:
   * 1. Tool remains unavailable (availability: false)
   * 2. Approval status changes to "true"
   * 3. Tool stays in requested state
   *
   * @param {Object} item - The tool item to approve
   */
  async function approve(item) {
    const id = item._id;
    const updated = { approved: "true" };
    await apiSend(`/tool/${id}`, "PATCH", updated);
    setTools((prev) =>
      prev.map((t) => (t._id === id ? { ...t, ...updated } : t))
    );
  }

  /**
   * Deny Request Handler - Rejects a pending tool request and resets tool status
   *
   * When an admin denies a request:
   * 1. Tool becomes available again (availability: true)
   * 2. Request status is reset (requested: false)
   * 3. Approval status is set to "false"
   * 4. All user information is cleared
   * 5. Tool returns to its original available state
   *
   * @param {Object} item - The tool item to deny
   */
  async function deny(item) {
    const id = item._id;
    const updated = {
      requested: false, // Reset request status
      approved: "false", // Mark as denied
      availability: true, // Make tool available again
      first_name: "", // Clear user information
      last_name: "",
      email: "",
      pickup_date: "",
      return_date: "",
      tool_name: item.tool_name, // Preserve tool details
      tool_type: item.tool_type,
      last_calibration_date: item.last_calibration_date,
    };
    await apiSend(`/tool/${id}`, "PATCH", updated);
    setTools((prev) =>
      prev.map((t) => (t._id === id ? { ...t, ...updated } : t))
    );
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
          <h2>{t("admingreeting")}</h2>
        </div>
        <div className="Login">
          <button onClick={handleLogout}>{t("logout")}</button>
        </div>
      </div>
      <div className="bottom_section">
        <div className="table_section">
          {/* "Requests" view shows pending requests with approve/deny functionality */}
          <Search data={tools} info={"Requests"} />
          {/* Inventory view shows all tools for management purposes */}
          <Search data={tools} info={"Inventory"} />
        </div>
      </div>
    </div>
  );
}

export default Admin;

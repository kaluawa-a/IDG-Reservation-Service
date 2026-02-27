import "./PopUp.css";
import { useMemo, useState, useEffect } from "react";
import { apiSend } from "./api";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

/**
 * PopDisplay Component - Dynamic Modal Content Handler
 *
 * This component is the core of the popup system, handling different types of modals:
 * - "Add Item": Create new tools in the inventory
 * - "Edit Item": Modify existing tool details
 * - "Request Tool": Submit tool requests (guest users)
 * - "Approve/Deny": Admin actions on pending requests
 * - "Delete Item": Remove tools from inventory
 *
 * Key Features:
 * - Dynamic form rendering based on popup type
 * - Form validation and error handling
 * - Database operations with optimistic updates
 * - Event dispatching for real-time UI synchronization
 * - Navigation to different pages after actions
 */
function PopDisplay({ display, item = {}, onRequest, onClose, waitlist }) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  // Navigation handler to completed requests page
  const handleComplete = async () => {
    await apiSend("/api/send-email", "POST", {
      email: form.email,
      mailEvent: "complete",
    });
    navigate("/Completed");
  };

  // Safe handler functions with fallbacks to prevent UI crashes
  const safeRequest = onRequest ?? (() => {});
  const closeIf = onClose ?? (() => {});

  // State for tool request form (pickup/return dates)
  const [pickupDate, setPickupDate] = useState(item?.pickup_date || "");
  const [returnDate, setReturnDate] = useState(item?.return_date || "");

  // State for Add Item form
  const [addForm, setAddForm] = useState({
    tool_name: "",
    tool_type: "",
    last_calibration_date: "",
  });
  const [addErrors, setAddErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // State for Edit Item form
  const [editForm, setEditForm] = useState({
    tool_name: item.tool_name || "",
    tool_type: item.tool_type || "",
    availability: item.availability || true,
    last_calibration_date: item.last_calibration_date || "",
  });

  // Handler for updating edit form fields
  const handleEditField = (field, value) => {
    setEditForm((prev) => ({ ...prev, [field]: value }));
  };

  /**
   * Edit Item Submission Handler
   *
   * Updates existing tool information in the database and:
   * 1. Sends PATCH request with modified fields
   * 2. Dispatches custom event to notify other components
   * 3. Closes popup and refreshes page for immediate updates
   *
   * @param {Event} e - Form submission event
   */
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      const id = item?._id;
      if (!id) throw new Error(t("iderror"));

      const changes = {
        tool_name: editForm.tool_name,
        tool_type: editForm.tool_type,
        availability: editForm.availability,
        last_calibration_date: editForm.last_calibration_date,
      };

      await apiSend(`/tool/${id}`, "PATCH", changes);

      // Dispatch custom event to notify other components of the change
      window.dispatchEvent(
        new CustomEvent("tools:changed", { detail: { id, changes } })
      );

      // Close popup and refresh page
      if (typeof onClose === "function") {
        onClose();
      }
      window.location.reload();
    } catch (err) {
      console.error(t("itemupdaterror"), err);
    }
  };

  /**
   * Delete Item Handler
   *
   * Removes tools from the inventory with:
   * 1. User confirmation dialog to prevent accidental deletion
   * 2. DELETE request to remove tool from database
   * 3. Custom event dispatch for real-time UI updates
   * 4. Popup closure and page refresh
   */
  const handleDeleteItem = async () => {
    // Simple browser confirmation to prevent accidental deletion
    if (!window.confirm(t("removalconfirm"))) {
      return;
    }

    try {
      const id = item?._id;
      if (!id) throw new Error(t("iderror"));

      // Send DELETE request to remove the tool
      await apiSend(`/tool/${id}`, "DELETE");

      // Dispatch event to notify other components that tools have changed
      window.dispatchEvent(
        new CustomEvent("tools:changed", {
          detail: { action: "deleted", id },
        })
      );

      // Close popup and refresh page
      if (typeof onClose === "function") {
        onClose();
      }
      window.location.reload();
    } catch (err) {
      console.error(t("deleteerror"), err);
      alert(t("deleteerrormssg"));
    }
  };

  // Update editForm when item changes (for edit mode)
  useEffect(() => {
    if (item && display === "Edit Item") {
      setEditForm({
        tool_name: item.tool_name || "",
        tool_type: item.tool_type || "",
        availability: item.availability || true,
        last_calibration_date: item.last_calibration_date || "",
      });
    }
  }, [item, display]);

  const title = useMemo(() => {
    switch (display) {
      case "Approve":
        return t("approvereq");
      case "Deny":
        return t("denyreq");
      case "Edit":
        return t("editres");
      case "Request":
        return t("requestaction");
      case "Add":
        return t("addnew");
      case "Waitlist Item":
        return t("waitlist");
      default:
        return "";
    }
  }, [display]);

  // REQUEST MODE (GUEST)
  const [form, setForm] = useState({
    first_name: item.first_name || "",
    last_name: item.last_name || "",
    email: item.email || "",
    pickup_date: item.pickup_date || "",
    return_date: item.return_date || "",
  });
  const [errors, setErrors] = useState({});

  function updateField(k, v) {
    setForm((prev) => ({ ...prev, [k]: v }));
  }

  function updateAddField(k, v) {
    setAddForm((prev) => ({ ...prev, [k]: v }));
  }

  function validateAdd() {
    const e = {};
    if (!addForm.tool_name.trim()) e.tool_name = t("required_itemname");
    if (!addForm.tool_type.trim()) e.tool_type = t("required_itemtype");
    if (
      addForm.tool_type &&
      !["mech", "elec"].includes(addForm.tool_type.toLowerCase())
    ) {
      e.tool_type = t("itemtype_warn");
    }
    if (!addForm.last_calibration_date)
      e.last_calibration_date = t("required_calibration");
    setAddErrors(e);
    return Object.keys(e).length === 0;
  }

  async function submitAddItem(e) {
    e?.preventDefault?.();
    if (!validateAdd()) return;

    setIsSubmitting(true);
    try {
      // Get today's date in YYYY-MM-DD format
      const today = new Date().toISOString().split("T")[0];

      const newItemPayload = {
        tool_name: addForm.tool_name.trim(),
        tool_type: addForm.tool_type.toLowerCase(),
        last_calibration_date: addForm.last_calibration_date,
        requested: false,
        approved: "false",
        availability: true,
        req_date: today,
        // Add missing required fields with default values to prevent search crashes
        first_name: "",
        last_name: "",
        email: "",
        pickup_date: "",
        return_date: "",
      };

      // Send POST request to create new tool
      const createdTool = await apiSend("/tool", "POST", newItemPayload);

      // Close popup
      if (typeof closeIf === "function") {
        closeIf();
      }

      // Dispatch event to notify other components that tools have changed
      window.dispatchEvent(
        new CustomEvent("tools:changed", {
          detail: { action: "added", payload: createdTool },
        })
      );

      // Reset form
      setAddForm({
        tool_name: "",
        tool_type: "",
        last_calibration_date: "",
      });
      setAddErrors({});
    } catch (err) {
      console.error(t("adderror"), err);
      setAddErrors({ submit: t("adderrormssg") });
    } finally {
      setIsSubmitting(false);
    }
  }

  function validate() {
    const e = {};
    if (!form.first_name.trim()) e.first_name = t("required_firstname");
    if (!form.last_name.trim()) e.last_name = t("required_lastname");
    if (!form.email.trim()) e.email = t("required_email");
    // Lightweight email check
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = t("invalid_email");
    if (!form.pickup_date) e.pickup_date = t("required_pickupdate");
    if (!form.return_date) e.return_date = t("required_returndate");
    if (
      form.pickup_date &&
      form.return_date &&
      form.return_date < form.pickup_date
    ) {
      e.return_date = t("invalid_returndate");
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function submitRequest(e) {
    e?.preventDefault?.();
    if (!validate()) return;

    // Get today's date in YYYY-MM-DD format
    const today = new Date().toISOString().split("T")[0];

    const renterPayload = {
      first_name: form.first_name.trim(),
      last_name: form.last_name.trim(),
      email: form.email.trim(),
      pickup_date: form.pickup_date,
      return_date: form.return_date,
      tool_name: item.tool_name,
      tool_type: item.tool_type,
      last_calibration_date: item.last_calibration_date,
      req_date: today,
      waitlist: false,
    };

    try {
      // Expect parent to PUT the tool with requested:true, approved:false, availability: false plus renterPayload
      if (typeof onRequest !== "function") {
        console.warn(t("warn_popup"));
      }
      await safeRequest(item._id, renterPayload);
      // Close popup if close function is provided
      if (typeof closeIf === "function") {
        closeIf();
      }
      // Navigate to completed page after successful request
      handleComplete(item.email);
    } catch (err) {
      console.error(err);
    }
  }
  async function submitWaitlist(e) {
    e?.preventDefault?.();
    if (!validate()) return;

    // Get today's date in YYYY-MM-DD format
    const today = new Date().toISOString().split("T")[0];

    const waitlistPayload = {
      first_name: form.first_name.trim(),
      last_name: form.last_name.trim(),
      email: form.email.trim(),
      pickup_date: form.pickup_date,
      return_date: form.return_date,
      tool_name: item.tool_name,
      tool_type: item.tool_type,
      last_calibration_date: item.last_calibration_date,
      req_date: today,
      waitlisted: true, // Mark as waitlisted
    };

    try {
      // Expect parent to PATCH the tool with waitlisted:true plus user info
      if (typeof waitlist !== "function") {
        console.warn(t("warn_popup"));
      }
      await waitlist(item._id, waitlistPayload);

      // Close popup if close function is provided
      if (typeof closeIf === "function") {
        closeIf();
      }

      // Navigate to completed page after successful waitlist
      handleComplete(item.email);
    } catch (err) {
      console.error(err);
    }
  }
  // DB-backend actions from popup
  async function confirmApprove() {
    try {
      const id = item?._id;
      if (!id) throw new Error(t("iderror"));
      const changes = { approved: "true" };
      await apiSend(`/tool/${id}`, "PATCH", changes);
      window.dispatchEvent(
        new CustomEvent("tools:changed", { detail: { id, changes } })
      );
      // Optional : parent can still do local UI update only (no API)
      if (typeof onApprove === "function") onApprove({ ...item, ...changes });
      if (typeof onClose === "function") onClose();
    } catch (err) {
      console.error(err);
    }
  }

  async function confirmDeny() {
    try {
      const id = item?._id;
      if (!id) throw new Error(t("iderror"));
      const changes = { approved: "false", availability: true };
      await apiSend(`/tool/${id}`, "PATCH", changes);
      window.dispatchEvent(
        new CustomEvent("tools:changed", { detail: { id, changes } })
      );
      if (typeof onDeny === "function") onDeny({ ...item, ...changes });
      if (typeof onClose === "function") onClose();
    } catch (err) {
      console.error(err);
    }
  }

  async function confirmEdit() {
    try {
      const id = item?._id;
      if (!id) throw new Error(t("iderror"));
      const changes = {};
      if (pickupDate) changes.pickup_date = pickupDate;
      if (returnDate) changes.return_date = returnDate;
      await apiSend(`/tool/${id}`, "PATCH", changes);
      window.dispatchEvent(
        new CustomEvent("tools:changed", { detail: { id, changes } })
      );
      if (typeof onClose === "function") onClose();
    } catch (err) {
      console.error(err);
    }
  }

  switch (display) {
    case t("add"):
      return (
        <>
          <h3>{t("addnew")}:</h3>
          <form onSubmit={submitAddItem}>
            <label>{t("item")}:</label>
            <input
              type="text"
              placeholder={t("newitem")}
              value={addForm.tool_name}
              onChange={(e) => updateAddField("tool_name", e.target.value)}
            />
            {addErrors.tool_name && (
              <div className="error">{addErrors.tool_name}</div>
            )}

            <label>{t("type")}:</label>
            <select
              value={addForm.tool_type}
              onChange={(e) => updateAddField("tool_type", e.target.value)}
            >
              <option value="">{t("selecttype")}</option>
              <option value="mech">{t("mechanical")}</option>
              <option value="elec">{t("electrical")}</option>
            </select>
            {addErrors.tool_type && (
              <div className="error">{addErrors.tool_type}</div>
            )}

            <label>{t("calibrationdate")}:</label>
            <input
              type="date"
              value={addForm.last_calibration_date}
              onChange={(e) =>
                updateAddField("last_calibration_date", e.target.value)
              }
            />
            {addErrors.last_calibration_date && (
              <div className="error">{addErrors.last_calibration_date}</div>
            )}

            {addErrors.submit && (
              <div className="error">{addErrors.submit}</div>
            )}

            <br />
            <div className="Envoyer">
              <input
                type="submit"
                value={isSubmitting ? t("adding") : t("additem")}
                disabled={isSubmitting}
              />
            </div>
            <br />
          </form>
        </>
      );
    case t("edit"):
      return (
        <>
          <h3>{t("editres")}</h3>
          <p>
            {t("requestername")}: {`${item.first_name} ${item.last_name}`}
            <br />
            {t("email")}: {item.email}
            <br />
            {t("requesteditem")}: {item.tool_name}
            <br />
            {t("approved")}: {item.approved === "true" ? t("true") : t("false")}
          </p>
          <form>
            <label>{t("pickupdate")}:</label>
            <input
              type="date"
              value={pickupDate}
              onChange={(e) => setPickupDate(e.target.value)}
            />
            <label>{t("returndate")}:</label>
            <input
              type="date"
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
            />
            <div className="Envoyer">
              {/* <button type="button" onClick={confirmEdit}> use this is you dont want the refresh*/}
              <button
                type="button"
                onClick={() => {
                  confirmEdit();
                  window.location.reload();
                }}
              >
                {t("confirm")}
              </button>
              <h3>{t("revise")}:</h3>
              <button
                type="button"
                onClick={() => {
                  confirmApprove();
                  window.location.reload();
                }}
              >
                {t("confirmapprove")}
              </button>
              <button
                type="button"
                onClick={() => {
                  confirmDeny();
                  window.location.reload();
                }}
              >
                {t("confirmdeny")}
              </button>
            </div>
            <br />
          </form>
        </>
      );
    case t("deny"):
      return (
        <div className="popup_action">
          <h3>{t("denyreq")}</h3>
          <p className="popup_question">{t("confirmdenymssg")}</p>
          <br />
          <table>
            <thead>
              <tr>
                <th>{t("requester")}</th>
                <th>{t("email")}</th>
                <th>{t("item")}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  {`${item.first_name ?? ""} ${item.last_name ?? ""}`.trim() ||
                    "N/A"}
                </td>
                <td>{item.email || "N/A"}</td>
                <td>{item.tool_name || "N/A"}</td>
              </tr>
            </tbody>
          </table>
          <br />
          <div>
            {/* <button onClick={confirmDeny}> Use this is you dont want the reload*/}
            <button
              onClick={() => {
                confirmDeny();
                window.location.reload();
              }}
            >
              {t("confirmdeny")}
            </button>
            <button onClick={closeIf}>{t("cancel")}</button>
          </div>
        </div>
      );
    case t("approve"):
      return (
        <div className="popup_action">
          <h3>{t("approvereq")}</h3>
          <p className="popup_question">{t("confirmapprovemssg")}</p>
          <br />
          <table>
            <thead>
              <tr>
                <th>{t("requester")}</th>
                <th>{t("email")}</th>
                <th>{t("item")}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  {`${item.first_name ?? ""} ${item.last_name ?? ""}`.trim() ||
                    "N/A"}
                </td>
                <td>{item.email || "N/A"}</td>
                <td>{item.tool_name || "N/A"}</td>
              </tr>
            </tbody>
          </table>
          <br />
          <div>
            {/* <button onClick={confirmApprove}> Use this is you dont want the reload*/}
            <button
              onClick={() => {
                confirmApprove();
                window.location.reload();
              }}
            >
              {t("confirmapprove")}
            </button>
            <button onClick={closeIf}>{t("cancel")}</button>
          </div>
        </div>
      );
    case t("edititem"):
      return (
        <>
          <form onSubmit={handleEditSubmit}>
            <h3>{t("edititem_details")}:</h3>

            <label>{t("edititem")}:</label>
            <input
              type="text"
              value={editForm.tool_name}
              onChange={(e) => handleEditField("tool_name", e.target.value)}
              placeholder={t("itemname_input")}
            />
            <br />

            <label>{t("itemtype")}:</label>
            <select
              value={editForm.tool_type}
              onChange={(e) => handleEditField("tool_type", e.target.value)}
            >
              <option value="mech">{t("mechanical")}</option>
              <option value="elec">{t("electrical")}</option>
            </select>
            <br />

            <label>{t("avail")}:</label>
            <div className="availability_buttons">
              <input
                type="button"
                value="Yes"
                className={`availability_buttons ${
                  item.availability === true ? "selected" : ""
                }`}
                onClick={() => handleEditField("availability", true)}
              />
              <input
                type="button"
                value="No"
                className={`availability_buttons ${
                  item.availability === false ? "selected" : ""
                }`}
                onClick={() => handleEditField("availability", false)}
              />
            </div>

            <br />
            <label>{t("calibrationdate")}:</label>
            <input
              type="date"
              value={editForm.last_calibration_date}
              onChange={(e) =>
                handleEditField("last_calibration_date", e.target.value)
              }
            />
            <br />
            <div className="Envoyer">
              <button type="submit">{t("submit")}</button>
              <button type="button" onClick={handleDeleteItem}>
                {t("removeitem")}
              </button>
            </div>
            <br />
          </form>
        </>
      );
    case t("request"):
      return (
        <>
          <h3>{t("requestaction")}</h3>
          <form onSubmit={submitRequest}>
            <label>{t("firstname")}:</label>
            <input
              type="text"
              onChange={(e) => updateField("first_name", e.target.value)}
            />
            {errors.first_name && (
              <div className="error">{errors.first_name}</div>
            )}
            <label>{t("lastname")}:</label>
            <input
              type="text"
              onChange={(e) => updateField("last_name", e.target.value)}
            />
            {errors.last_name && (
              <div className="error"> {errors.last_name}</div>
            )}
            <label>{t("email")}:</label>
            <input
              type="email"
              onChange={(e) => updateField("email", e.target.value)}
            />
            {errors.email && <div className="error">{errors.email}</div>}
            <label>{t("pickupdate")}:</label>
            <input
              type="date"
              onChange={(e) => updateField("pickup_date", e.target.value)}
            />
            {errors.pickup_date && (
              <div className="error">{errors.pickup_date}</div>
            )}
            <label>{t("returndate")}:</label>
            <input
              type="date"
              onChange={(e) => updateField("return_date", e.target.value)}
            />
            {errors.return_date && (
              <div className="error">{errors.return_date}</div>
            )}

            <br />
            <input type="submit" value={t("submitrequest")} />
            <br />
          </form>
        </>
      );
    case t("waitlist"):
      return (
        <>
          <h3>{t("waitlist")}</h3>
          <form onSubmit={submitWaitlist}>
            <label>{t("firstname")}:</label>
            <input
              type="text"
              onChange={(e) => updateField("first_name", e.target.value)}
            />
            {errors.first_name && (
              <div className="error">{errors.first_name}</div>
            )}
            <label>{t("lastname")}:</label>
            <input
              type="text"
              onChange={(e) => updateField("last_name", e.target.value)}
            />
            {errors.last_name && (
              <div className="error"> {errors.last_name}</div>
            )}
            <label>{t("email")}:</label>
            <input
              type="email"
              onChange={(e) => updateField("email", e.target.value)}
            />
            {errors.email && <div className="error">{errors.email}</div>}
            <label>{t("pickupdate")}:</label>
            <input
              type="date"
              onChange={(e) => updateField("pickup_date", e.target.value)}
            />
            {errors.pickup_date && (
              <div className="error">{errors.pickup_date}</div>
            )}
            <label>{t("returndate")}:</label>
            <input
              type="date"
              onChange={(e) => updateField("return_date", e.target.value)}
            />
            {errors.return_date && (
              <div className="error">{errors.return_date}</div>
            )}

            <br />
            <input type="submit" value={t("submitrequest")} />
            <br />
          </form>
        </>
      );

    default:
      return null;
  }
}

export default PopDisplay;

import Popup from "reactjs-popup";
import "reactjs-popup/dist/index.css";
import PopDisplay from "./PopDisplay";
import "./PopUp.css";

/**
 * PopModal Component - Modal Dialog Wrapper
 *
 * This component serves as a reusable modal wrapper that:
 * - Creates popup dialogs using reactjs-popup library
 * - Positions modals in the top-left area of the screen
 * - Provides a consistent close button (X) for all modals
 * - Delegates the actual content rendering to PopDisplay component
 *
 * Usage:
 * - Used throughout the application for forms, confirmations, and displays
 * - Supports different popup types (Add, Edit, Approve, Request, etc.)
 * - Handles modal positioning and styling consistently
 *
 * @param {string} popupType - The type of popup to display (determines content)
 * @param {Object} item - The tool item data to work with
 * @param {Function} onApprove - Callback for approving requests
 * @param {Function} onDeny - Callback for denying requests
 * @param {Function} onRequest - Callback for submitting tool requests
 */
const PopModal = ({
  popupType,
  item,
  onApprove,
  onDeny,
  onRequest,
  waitlist,
}) => (
  <Popup
    trigger={<button>{popupType}</button>}
    position="top left"
    modal
    className="custom_popup"
  >
    {(close) => (
      <div className="inner_popup">
        {/* Close button positioned in the top-right of the modal */}
        <button onClick={close}>X</button>

        {/* PopDisplay component handles the actual modal content based on popupType */}
        <PopDisplay
          display={popupType}
          item={item}
          onApprove={onApprove}
          onDeny={onDeny}
          onRequest={onRequest}
          onClose={close}
          waitlist={waitlist}
        />
      </div>
    )}
  </Popup>
);

export default PopModal;

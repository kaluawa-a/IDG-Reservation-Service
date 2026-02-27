import PopModal from "./PopUp";
import { useState } from "react";
import "./Search.css";
import { sortResults, InLineSort } from "./Sort-Search";
import { useTranslation } from "react-i18next";

export function BasicInventory({ filteredResults }) {
  const { t } = useTranslation();
  const [inventorySortBy, setInventorySortBy] = useState({
    field: "",
    direction: "ascending",
  });
  const sortedResults = sortResults([...filteredResults], inventorySortBy);
  return (
    <div id="ItemList">
      <table>
        <thead>
          <tr>
            <th>{t("item")}</th>
            <th>
              {t("itemtype")}{" "}
              <InLineSort
                setSortBy={setInventorySortBy}
                sortItem={"tool_type"}
                sortBy={inventorySortBy}
              />
            </th>
            <th>
              {t("avail")}{" "}
              <InLineSort
                setSortBy={setInventorySortBy}
                sortItem={"availability"}
                sortBy={inventorySortBy}
              />
            </th>
            <th>
              {t("calibrationdate")}{" "}
              <InLineSort
                setSortBy={setInventorySortBy}
                sortItem={"last_calibration_date"}
                sortBy={inventorySortBy}
              />
            </th>
            <th>{t("action")}</th>
          </tr>
        </thead>
        <tbody>
          {sortedResults.map((item) => (
            <tr>
              <td>{item.tool_name || "N/A"}</td>
              <td>
                {item.tool_type
                  ? item.tool_type === "elec"
                    ? t("electrical")
                    : t("mechanical")
                  : "N/A"}
              </td>
              <td
                className={
                  item.availability === false
                    ? t("unavailstate")
                    : t("availstate")
                }
              >
                {item.availability === false ? t("false") : t("true")}
              </td>
              <td>{item.last_calibration_date || "N/A"}</td>
              <td>
                <PopModal popupType={t("edititem")} item={item} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export function BasicRequestList({ filteredResults, onApprove, onDeny }) {
  const { t } = useTranslation();
  const [requestSortBy, setRequestSortBy] = useState({
    field: "req_date",
    direction: "descending",
  });
  const sortedResults = sortResults([...filteredResults], requestSortBy);
  return (
    <div id="RequestList">
      <table>
        <thead>
          <tr>
            <th>{t("requesteditem")}</th>
            <th>{t("requestername")}</th>
            <th>{t("email")}</th>
            <th>
              {t("requestdate")}{" "}
              <InLineSort
                setSortBy={setRequestSortBy}
                sortItem={"req_date"}
                sortBy={requestSortBy}
              />
            </th>
            <th>
              {t("pickupdate")}{" "}
              <InLineSort
                setSortBy={setRequestSortBy}
                sortItem={"pickup_date"}
                sortBy={requestSortBy}
              />
            </th>
            <th>
              {t("returndate")}{" "}
              <InLineSort
                setSortBy={setRequestSortBy}
                sortItem={"return_date"}
                sortBy={requestSortBy}
              />
            </th>
            <th>
              {t("waitlisted")}{" "}
              <InLineSort
                setSortBy={setRequestSortBy}
                sortItem={"waitlisted"}
                sortBy={requestSortBy}
              />
            </th>
            <th colSpan="2">Action</th>
          </tr>
        </thead>
        <tbody>
          {sortedResults
            .filter(
              (item) =>
                item.requested === true &&
                item.first_name !== "" &&
                item.approved === "pending"
            )
            .map((item) => (
              <tr style={{ cursor: "pointer" }}>
                <td>{item.tool_name || "N/A"}</td>
                <td>
                  {`${item.first_name || ""} ${item.last_name || ""}`.trim() ||
                    "N/A"}
                </td>
                <td>{item.email || "N/A"}</td>
                <td>{item.req_date || "N/A"}</td>
                <td>{item.pickup_date || "N/A"}</td>
                <td>{item.return_date || "N/A"}</td>
                <td>{item.waitlisted === "true" ? t("true") : t("false")}</td>

                <td>
                  <PopModal
                    popupType={t("approve")}
                    item={item}
                    onApprove={onApprove}
                  />
                </td>
                <td>
                  <PopModal popupType={t("deny")} item={item} onDeny={onDeny} />
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
export function GuestInventory({ filteredResults, onRequest, waitlist }) {
  const { t } = useTranslation();
  const [guestInvSortBy, setGuestInvSortBy] = useState({
    field: "",
    direction: "ascending",
  });
  const sortedResults = sortResults([...filteredResults], guestInvSortBy);
  return (
    <>
      <div id="ItemList" style={{ maxHeight: "484px" }}>
        <table>
          <thead>
            <tr>
              <th>{t("item")}</th>
              <th>
                {t("avail")}{" "}
                <InLineSort
                  setSortBy={setGuestInvSortBy}
                  sortItem={"availability"}
                  sortBy={guestInvSortBy}
                />
              </th>
              <th>{t("currentowner")}</th>
              <th>{t("pickupdate")}</th>
              <th>{t("returndate")}</th>
              <th>{t("action")}</th>
            </tr>
          </thead>
          <tbody>
            {sortedResults.map((item) => (
              <tr>
                <td>{item.tool_name}</td>
                <td
                  className={
                    item.availability === false
                      ? t("unavailstate")
                      : t("availstate")
                  }
                >
                  {item.availability === false ? t("false") : t("true")}
                </td>
                <td>
                  {item.availability === true
                    ? "N/A"
                    : `${item.first_name || ""} ${item.last_name || ""}`.trim()}
                </td>
                <td>{item.availability === true ? "N/A" : item.pickup_date}</td>
                <td>{item.availability === true ? "N/A" : item.return_date}</td>
                <td>
                  {item.availability === false ? (
                    <PopModal
                      popupType={t("waitlist")}
                      item={item}
                      waitlist={waitlist}
                    />
                  ) : (
                    <PopModal
                      popupType={t("request")}
                      item={item}
                      onRequest={onRequest}
                    />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
export function RequestHistory({ filteredResults }) {
  const { t } = useTranslation();
  const [historySortBy, setHistorySortBy] = useState({
    field: "req_date",
    direction: "descending",
  });
  const sortedResults = sortResults([...filteredResults], historySortBy);
  return (
    <div id="RequestListPlus">
      <table>
        <thead>
          <tr>
            <th>{t("requesteditem")}</th>
            <th>{t("requestername")}</th>
            <th>{t("email")}</th>
            <th>
              {t("requestdate")}{" "}
              <InLineSort
                setSortBy={setHistorySortBy}
                sortItem={"req_date"}
                sortBy={historySortBy}
              />
            </th>
            <th>
              {t("pickupdate")}{" "}
              <InLineSort
                setSortBy={setHistorySortBy}
                sortItem={"pickup_date"}
                sortBy={historySortBy}
              />
            </th>
            <th>
              {t("returndate")}{" "}
              <InLineSort
                setSortBy={setHistorySortBy}
                sortItem={"return_date"}
                sortBy={historySortBy}
              />
            </th>
            <th>
              {t("approved")}{" "}
              <InLineSort
                setSortBy={setHistorySortBy}
                sortItem={"approved"}
                sortBy={historySortBy}
              />
            </th>
            <th>{t("action")}</th>
          </tr>
        </thead>
        <tbody>
          {sortedResults
            .filter(
              (item) =>
                item.requested === true &&
                item.first_name !== "" &&
                item.approved !== "pending"
            )
            .map((item) => (
              <tr style={{ cursor: "pointer" }}>
                <td>{item.tool_name || "N/A"}</td>
                <td>
                  {`${item.first_name || ""} ${item.last_name || ""}`.trim() ||
                    "N/A"}
                </td>
                <td>{item.email || "N/A"}</td>
                <td>{item.req_date || "N/A"}</td>
                <td>{item.pickup_date || "N/A"}</td>
                <td>{item.return_date || "N/A"}</td>
                <td
                  className={
                    item.approved === "true" ? t("approved") : t("unapproved")
                  }
                >
                  {item.approved === "true" ? t("true") : t("false")}
                </td>
                <td>
                  <PopModal popupType={t("edit")} item={item} />
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
export function LimitListRequest({ filteredResults }) {
  const { t } = useTranslation();
  const [adminSortBy, setAdminSortBy] = useState({
    field: "req_date",
    direction: "descending",
  });
  const sortedResults = sortResults([...filteredResults], adminSortBy);
  return (
    <div id="RequestList">
      <table>
        <thead>
          <tr>
            <th>{t("requesteditem")}</th>
            <th>{t("requestername")}</th>
            <th>{t("email")}</th>
            <th>
              {t("requestdate")}{" "}
              <InLineSort
                setSortBy={setAdminSortBy}
                sortItem={"req_date"}
                sortBy={adminSortBy}
              />
            </th>
            <th>
              {t("pickupdate")}{" "}
              <InLineSort
                setSortBy={setAdminSortBy}
                sortItem={"pickup_date"}
                sortBy={adminSortBy}
              />
            </th>
            <th>
              {t("returndate")}{" "}
              <InLineSort
                setSortBy={setAdminSortBy}
                sortItem={"return_date"}
                sortBy={adminSortBy}
              />
            </th>
            <th>
              {t("approved")}{" "}
              <InLineSort
                setSortBy={setAdminSortBy}
                sortItem={"approved"}
                sortBy={adminSortBy}
              />
            </th>
            <th>{t("action")}</th>
          </tr>
        </thead>
        <tbody>
          {sortedResults
            .filter(
              (item) =>
                item.requested === true &&
                item.first_name !== "" &&
                item.approved != "pending"
            )
            .slice(0, 5)
            .map((item) => (
              <tr style={{ cursor: "pointer" }}>
                <td>{item.tool_name || "N/A"}</td>
                <td>
                  {`${item.first_name || ""} ${item.last_name || ""}`.trim() ||
                    "N/A"}
                </td>
                <td>{item.email || "N/A"}</td>
                <td>{item.req_date || "N/A"}</td>
                <td>{item.pickup_date || "N/A"}</td>
                <td>{item.return_date || "N/A"}</td>
                <td
                  className={
                    item.approved === "true" ? t("approved") : t("unapproved")
                  }
                >
                  {item.approved === "true" ? t("true") : t("false")}
                </td>
                <td>
                  <PopModal popupType={t("edit")} item={item} />
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
function SearchList({
  filteredResults,
  tableFilter,
  onApprove,
  onDeny,
  onRequest,
  waitlist,
}) {
  if (tableFilter === "Inventory") {
    return <BasicInventory filteredResults={filteredResults} />;
  } else if (tableFilter === "guestInventory") {
    return (
      <GuestInventory filteredResults={filteredResults} onRequest={onRequest} />
    );
  } else if (tableFilter === "reqHistory") {
    return <RequestHistory filteredResults={filteredResults} />;
  } else if (tableFilter === "limitHistory") {
    return <LimitListRequest filteredResults={filteredResults} />;
  }
  return (
    <BasicRequestList
      filteredResults={filteredResults}
      onApprove={onApprove}
      onDeny={onDeny}
    />
  );
}
export default SearchList;

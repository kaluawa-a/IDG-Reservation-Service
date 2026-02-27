import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Tool = (props) => {
    const { tool } = props;
    return ( 
        <tr>
            <td>{tool.tool_name || "N/A" }</td>
            <td>{tool.tool_type || "N/A"}</td>
            <td>{tool.availability ? "Available" : "Rented" } </td>

            {/* Conditional fields if tool is rented. Always render all fields, fallback to "N/A" if not applicable */}
            <td>{tool.availability ? "N/A" : `${tool.first_name || ""} ${tool.last_name || ""}`.trim() || "N/A"}</td>
            <td>{tool.availability ? "N/A" : tool.email || "N/A"}</td>
            <td>{tool.availability ? "N/A" : tool.approved ? "Yes" : "No"}</td>
            <td>{tool.availability ? "N/A" : tool.pickup_date || "N/A"}</td>
            <td>{tool.availability ? "N/A" : tool.return_date || "N/A"}</td>


            <td>
                <Link className="btn btn-link" to={`/edit/${tool._id}`}>Edit |</Link>
                <button className="btn btn-link" onClick={() => props.deleteTool(tool._id)}>| Delete</button>
            </td>
        </tr>
    );
};

export default function ToolList() {
  const [tools, setTools] = useState([]);

  // This method fetches the tools from the database.
  useEffect(() => {
    async function getTools() {
      const response = await fetch(`http://localhost:5050/tool/`);
      if (!response.ok) {
        const message = `An error occurred: ${response.statusText}`;
        console.error(message);
        return;
      }
      const tools = await response.json();
      setTools(tools);
    }
    getTools();
    return;
  }, [tools.length]);

  // This method will delete a tool
  async function deleteTool(id) {
    await fetch(`http://localhost:5050/tool/${id}`, {
      method: "DELETE",
    });
    const newTools = tools.filter((el) => el._id !== id);
    setTools(newTools);
  }

  // This method will map out the tools on the table
  function toolList() {
    return tools.map((tool) => {
      return (
        <Tool
          tool={tool}
          deleteTool={() => deleteTool(tool._id)}
          key={tool._id}
        />
      );
    });
  }

  // This following section will display the table with the tools of individuals.
  return (
    <>
        <h3 className="text-lg font-semibold p-4">Tools</h3>
            <table className="table-auto w-full border-collapse border border-slate-400">
                <thead>
                    <tr>
                        <th>Tool Name</th>
                        <th>Type</th>
                        <th>Availability</th>
                        <th>Requester</th>
                        <th>Email</th>
                        <th>Approved</th>
                        <th>Pickup Date</th>
                        <th>Return Date</th> 
                        <th>Action</th>
                    </tr>
                </thead>
            <tbody>{toolList()}</tbody>
        </table>
    </>
  );
}
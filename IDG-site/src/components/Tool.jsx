import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function Tool() {
  const [form, setForm] = useState({        // React's useState hook
    requested: false,
    approved: "false",
    tool_name: "",
    tool_type: "",
    availability: false,
    first_name: "",
    last_name: "",
    email: "",
    pickup_date: "",
    return_date: ""                       // Initialized as null, but will be replaced by an object when someone rents the tool
  });
  const [isNew, setIsNew] = useState(true);
  const params = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchData() {
      const id = params.id?.toString() || undefined;
      if(!id) return;
      setIsNew(false);
      const response = await fetch(
        `http://localhost:5050/tool/${params.id.toString()}`
      );
      if (!response.ok) {
        const message = `An error has occurred: ${response.statusText}`;
        console.error(message);
        return;
      }
      const tool = await response.json();
      if (!tool) {
        console.warn(`Tool with id ${id} not found`);
        navigate("/");
        return;
      }
      setForm(tool);
    }
    fetchData();
    return;
  }, [params.id, navigate]);

  // These methods will update the state properties.
  function updateForm(value) {
    return setForm((prev) => {
      return { ...prev, ...value };
    });
  }

  // This function will handle the submission.
  async function onSubmit(e) {
    e.preventDefault();
    const tool = { ...form };
    try {
      let response;
      if (isNew) {
        // if we are adding a new tool we will POST to /tool.
        response = await fetch("http://localhost:5050/tool", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(tool),
        });
      } else {
        // if we are updating a tool we will PATCH to /tool/:id.
        response = await fetch(`http://localhost:5050/tool/${params.id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(tool),
        });
      }

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      console.error('A problem occurred adding or updating a tool: ', error);
    } finally {
      setForm({ requested: false, approved: "false", tool_name: "", tool_type: "", availability: false, first_name: "", last_name: "", email: "", pickup_date: "", return_date: ""
        });
      navigate("/");
    }
  }

  // This following section will display the form that takes the input from the user.
  return (
    <>
      <h3 className="text-lg font-semibold p-4 text-black">Create/Update Tool</h3>
      <form
        onSubmit={onSubmit}
        className="border rounded-lg overflow-hidden p-4"
      >
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 border-b border-slate-900/10 pb-12 md:grid-cols-2">
          <div>
            <h2 className="text-base font-semibold leading-7 text-slate-900">
              Add a tool to the inventory
            </h2>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Please enter the details of the tool you would like to add.
            </p>
          </div>

          <div className="grid max-w-2xl grid-cols-1 gap-x-6 gap-y-8 ">
            {/* Tool Name */}
            <div className="sm:col-span-4">
              <label
                htmlFor="tool_name"
                className="block text-sm font-medium leading-6 text-slate-900"
              >
                Tool name
              </label>
              <div className="mt-2">
                <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-slate-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                  <input
                    type="text"
                    name="tool_name"
                    id="tool_name"
                    className="block flex-1 border-0 bg-transparent py-1.5 pl-1 text-slate-900 placeholder:text-slate-400 focus:ring-0 sm:text-sm sm:leading-6"
                    placeholder="Tool"
                    value={form.tool_name}
                    onChange={(e) => updateForm({ tool_name: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {/* Tool Type */}
            <div className="sm:col-span-4">
              <label
                htmlFor="tool_type"
                className="block text-sm font-medium leading-6 text-slate-900"
              >
                Type
              </label>
              <div className="mt-2">
                <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-slate-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                  <input
                    type="text"
                    name="tool_type"
                    id="tool_type"
                    className="block flex-1 border-0 bg-transparent py-1.5 pl-1 text-slate-900 placeholder:text-slate-400 focus:ring-0 sm:text-sm sm:leading-6"
                    placeholder="Mech or Elec"
                    value={form.tool_type}
                    onChange={(e) => updateForm({ tool_type: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {/* Availability */}
            <div>
              <fieldset className="mt-4">
                <legend className="sr-only">Tool type</legend>
                <div className="space-y-4 sm:flex sm:items-center sm:space-x-10 sm:space-y-0">
                  <div className="flex items-center">
                    <input
                      id="yesAvailable"
                      name="availability"
                      type="radio"
                      value= "Available"
                      className="h-4 w-4 border-slate-300 text-slate-600 focus:ring-slate-600 cursor-pointer"
                      checked={form.availability === "Available"}
                      onChange={(e) => updateForm({ availability: e.target.value === "Available"})}
                    />
                    <label
                      htmlFor="yesAvailable"
                      className="ml-3 block text-sm font-medium leading-6 text-slate-900 mr-4"
                    >
                      Available
                    </label>

                    <input
                      id="notAvailable"
                      name="availability"
                      type="radio"
                      value="Requested"
                      className="h-4 w-4 border-slate-300 text-slate-600 focus:ring-slate-600 cursor-pointer"
                      checked={form.availability === "Requested"}
                      onChange={(e) => updateForm({ availability: e.target.value !== "Requested"})}
                    />
                    <label
                      htmlFor="notAvailable"
                      className="ml-3 block text-sm font-medium leading-6 text-slate-900 mr-4"
                    >
                      Rented
                    </label>
                    {/* If we ever need a third option
                    <input
                      id="positionSenior"
                      name="positionOptions"
                      type="radio"
                      value="Senior"
                      className="h-4 w-4 border-slate-300 text-slate-600 focus:ring-slate-600 cursor-pointer"
                      checked={form.level === "Senior"}
                      onChange={(e) => updateForm({ level: e.target.value })}
                    />
                    <label
                      htmlFor="positionSenior"
                      className="ml-3 block text-sm font-medium leading-6 text-slate-900 mr-4"
                    >
                      Senior
                    </label>
                    */} 
                  </div>
                </div>
              </fieldset>
            </div>

            {/* Conditional Fields for Rented Tools */}
            {form.availability === false && (
                <>
                    <div className="sm:col-span-4"> 
                        <label htmlFor="first_name" className="block text-sm font-medium text-slate-900">
                            First Name
                        </label>
                        <input
                            type="text"
                            name="first_name"
                            id="first_name"
                            className="mt-2 block w-full rounded-md border-0 py-1.5 pl-1 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm"
                            value={form.first_name}
                            onChange={((e) => updateForm({ first_name: e.target.value }))}
                        />
                    </div>

                    <div className = "sm:col-span-4">                       
                        <label htmlFor="last_name" className="block text-sm font-medium text-slate-900">
                            Last Name
                        </label>
                        <input
                            type="text"
                            name="last_name"
                            id="last_name"
                            className="mt-2 block w-full rounded-md border-0 py-1.5 pl-1 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm"
                            value={form.last_name}
                            onChange={(e) => updateForm({ last_name: e.target.value })}
                        />
                    </div>

                    <div className="sm:col-span-4">                        
                        <label htmlFor="email" className="block text-sm font-medium text-slate-900">
                            Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            id="email"      
                            className="mt-2 block w-full rounded-md border-0 py-1.5 pl-1 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm"
                            value={form.email}
                            onChange={(e)=> updateForm({ email: e.target.value })}
                        />
                    </div>

                    <div className="sm:col-span-4">                     
                        <label htmlFor="approved" className="block text-sm font-medium text-slate-900">
                            Approved
                        </label>
                        <select
                            name="approved"
                            id="approved"
                            className="mt-2 block w-full rounded-md border-0 py-1.5 pl-1 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm"
                            value={form.approved}
                            onChange={(e) => updateForm({ approved: e.target.value === "true" })}
                        >
                            <option value = ""> Select </option>
                            <option value = "true"> Yes </option>
                            <option value = "false"> No </option>
                        </select>
                    </div>

                    <div className="sm:col-span-4">
                        <label htmlFor="pickup_date" className="block text-sm font-medium text-slate-900">
                            Pickup Date
                        </label>
                        <input
                            type="date"
                            name="pickup_date"
                            id="pickup_date"
                            className="mt-2 block w-full rounded-md border-0 py-1.5 pl-1 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm"
                            value={form.pickup_date}
                            onChange={(e) => updateForm({ pickup_date: e.target.value })}
                        />
                    </div>

                    <div className="sm:col-span-4">
                        <label htmlFor="return_date" className="block text-sm font-medium text-slate-900">
                            Return Date
                        </label>
                        <input
                            type="date"
                            name="return_date"
                            id="return_date"
                            className="mt-2 block w-full rounded-md border-0 py-1.5 pl-1 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm"
                            value={form.return_date}
                            onChange={(e) => updateForm({ return_date: e.target.value })}
                        />
                    </div>
                </>
            )}
          </div>
        </div>
        <input
          type="submit"
          value="Save Tool"
          className="inline-flex items-center justify-center whitespace-nowrap text-md font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-slate-100 hover:text-accent-foreground h-9 rounded-md px-3 cursor-pointer mt-4"
        />
      </form>
    </>
  );
}
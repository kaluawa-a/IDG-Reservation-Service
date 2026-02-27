import React, { useEffect, useMemo, useState } from 'react'
import './Guest.css'

function InputBar() {
    const [inputValue, setInputValue] = useState("")  /* first state value*/
    const [submittedValue, setSubmittedValue] = useState(null) /* Store the selected tool's name (or null) */
    const [selectedItem, setSelectedItem] = useState(null);

    const handleChange = (event) => setInputValue(event.target.value);

    const handleSubmit = () => {
        setSubmittedValue(inputValue);
        setInputValue(''); // Clear input after submit
    };

    // List of tools
    const tools = useMemo(() => Array.from({length: 20 }, (_, i) => `Tool ${i + 1}`), []);

    // Live filter based on the input value
    const filteredTools = useMemo(() => {
        const q = inputValue.trim().toLowerCase();
        return q ? tools.filter(t => t.toLowerCase().includes(q)) : tools;
    }, [inputValue, tools]);

    // If the current selection falls out of the filtered list, clear it. 
    useEffect(() => {
        if (selectedItem && !filteredTools.includes(selectedItem)) {
            setSelectedItem(null);
        }
    }, [filteredTools, selectedItem]);

    return (
        <> {/* Everything inside a return needs to fit inside 1 container (<>) */}
            <div className='title'>
                <h2>Welcome Guest</h2>
            </div>

            {/* IDG LOGO */}
            <img
                src="/logo_idg.png"
                alt="Logo"
                className="corner-logo"
            />

            <div className='input-bar'>
                {/* Center horizontally with flex */}
                <form /* This form section allows the input bar to submit on enter.*/
                    onSubmit={(e) => {
                        e.preventDefault(); // prevent page reload/navigation on enter
                        handleSubmit();
                    }}
                    style={{
                        display: 'flex',
                        justifyContent: 'center', // Horizontal centering! Boopity bop this ain't AI
                        marginBottom: '20px'
                    }}
                >
                    <div className = "input-bar-text" >
                        <input
                            type = "text"
                            value = {inputValue}
                            onChange = {handleChange}
                            placeholder = "Look for tools..." /*Add text in the input bar*/
                            style = {{ padding: '8px', fontSize: '16px', width: '300px' }}
                            aria-label='Search tools'
                        />
                        <button type="submit">Search</button>
                    </div>
                </form>

                {/* Scrollable list container */}

                <div 
                    className="scrollable-list"
                    role="listbox"
                    aria-label="Tools"
                >
                    {filteredTools.length === 0 ? (
                        <div style ={{ padding:'8px', opacity:0.7}}>No matches</div>
                    ) : (
                        filteredTools.map((tool) => {
                            const isSelected = selectedItem === tool;
                            return (
                                <div
                                    key={tool}
                                    role="option"
                                    aria-selected={isSelected}
                                    tabIndex={0}
                                    className={`list-item ${isSelected ? 'selected' : ''}`}
                                    onClick={() => setSelectedItem(tool)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === ' ') {
                                            e.preventDefault();
                                            setSelectedItem(tool);
                                        }
                                    }}
                                >
                                    {tool}
                                </div>
                            );
                        })
                    )}
                </div>

                {submittedValue && (
                    <div style={{ textAlign: 'center', marginTop: '10px' }}>
                        <strong>You entered:</strong> {submittedValue}
                    </div>
                )}
            </div>
        </>
    )
}

export default InputBar

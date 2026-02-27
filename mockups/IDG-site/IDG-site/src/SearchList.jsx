import { useState, useEffect, useMemo } from 'react';
import './Search-List.css';
function SearchList() {
    const [searchItem, setSearchItem] = useState('');
    const [sortBy, setSortBy] = useState('approved');
    const [debouncedSearch, setDebouncedSearch] = useState('');

    const sampDat = [
        { id: 1, name: "Juniper", email: "julau@gmail.com", reqItem: "mech", approved: "n" },
        { id: 2, name: "Farah", email: "faali@gmail.com", reqItem: "elec", approved: "y" },
        { id: 3, name: "Todd", email: "toala@gmail.com", reqItem: "mech", approved: "n" },
        { id: 4, name: "Alex", email: "alaude@gmail.com", reqItem: "mech", approved: "n" },
        { id: 5, name: "Joe", email: "joiaco@gmail.com", reqItem: "mech", approved: "n" },
        { id: 6, name: "Pam", email: "pabeez@gmail.com", reqItem: "elec", approved: "y" },
        { id: 7, name: "Sam", email: "satuc@gmail.com", reqItem: "elec", approved: "y" },
        { id: 8, name: "Mia", email: "migot@gmail.com", reqItem: "elec", approved: "n" },
        { id: 9, name: "Mira", email: "mibel@gmail.com", reqItem: "mech", approved: "y" },
        { id: 10, name: "Ken", email: "kemar@gmail.com", reqItem: "elec", approved: "y" },
        { id: 11, name: "Tilly", email: "tilili@gmail.com", reqItem: "elec", approved: "y" },
        { id: 12, name: "Lynx", email: "lyver@gmail.com", reqItem: "mech", approved: "n" },
    ];

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchItem);
        }, 300);
        return () => clearTimeout(timer);
    }, [searchItem]);

    const filteredResults = useMemo(() => {
        let results = sampDat;

        if (debouncedSearch) {
            results = results.filter(item =>
                item.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
                item.email.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
                item.reqItem.toLowerCase().includes(debouncedSearch.toLowerCase())
            );
        }

        results.sort((a, b) => {
            if (sortBy === 'name') return a.name.localeCompare(b.name);
            if (sortBy === 'email') return a.email.localeCompare(b.email);
            if (sortBy === 'approved') return a.approved.localeCompare(b.approved);
            return 0;
        });

        return results;
    }, [debouncedSearch, sortBy]);

    const handleInput = (e) => {
        setSearchItem(e.target.value);
    };

    return (
  <div>
    <div>
      <input
        type="text"
        value={searchItem}
        onChange={handleInput}
        placeholder="Search"
      />
      {searchItem && <button onClick={() => setSearchItem('')}>x</button>}
    </div><br/>

    <ul>
      {filteredResults.map(item => (
        <li
          key={item.id}
          onClick={() =>
            alert(
              `Name: ${item.name}\nEmail: ${item.email}\nRequested Item: ${item.reqItem}\nApproved: ${item.approved}`
            )
          }
          style={{ cursor: 'pointer' }}
        >
          {item.name} - {item.email} - {item.reqItem}
        </li>
      ))
      }
    </ul>
  </div>
);

}

export default SearchList;

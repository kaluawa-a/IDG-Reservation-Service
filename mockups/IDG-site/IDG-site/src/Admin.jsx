import { useState } from 'react';
import admin_profile from './assets/admin_profile.png';
import './Admin.css';
import SearchList from './SearchList';

function Admin() {
    return (
        <>
            <header>
                <h4>Welcome [Admin]</h4>
                <div className="profile-access">
                    <button>Profile</button>
                </div>
            </header>
            <h4 id="list-head">Requests</h4>
            <SearchList />
            <h4 id="list-head">Inventory</h4>
            <div className="items-list">
                (Number of tool boxes)
            </div>
        </>
    );
}

export default Admin;

import React, { useState } from 'react';
const users = [
    { id: 1, name: 'Valya' },
    { id: 2, name: 'Oleg' },
    { id: 3, name: 'Anna' },
];

function Users() {
    const [filter, setFilter] = useState('');
    const filteredUsers = users.filter((user) => user.name.toLowerCase().includes(filter.toLowerCase()));

    return (
        <div>
            <h2>Список користувачів</h2>
            <input
                type="text"
                placeholder="фільтр за ім'ям"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
            />
            <ul>
                {filteredUsers.map((user) => (
                    <li key={user.id} className="card">
                        {user.name} <button onClick={() => alert(`Користувач ${user.name} (id=${user.id})`)}>Деталі</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Users;
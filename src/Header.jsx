import { useState } from 'react';

function Header({ header, setHeader }) {
    const [submit, setSubmit] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmit(true);
    };

    const handleEdit = (e) => {
        e.preventDefault();
        setSubmit(false);
    };

    return (
        <div className="header">
            <h2>Personal Information</h2>
            {submit ? (
                <div className='header-info'>
                    <div className="info-grid">
                        <div><strong>Name:</strong> {header.name}</div>
                        <div><strong>City:</strong> {header.city}</div>
                        <div><strong>Email:</strong> {header.email}</div>
                        <div><strong>Phone:</strong> {header.phone}</div>
                        <div><strong>Portfolio:</strong> {header.portfolio}</div>
                    </div>
                    <button onClick={handleEdit} className="btn-edit">Edit Information</button>
                </div>
            ) : (
                <form onSubmit={handleSubmit}>
                    <input 
                        type="text" 
                        value={header.name}
                        onChange={(e) => setHeader({...header, name: e.target.value})}
                        placeholder="Enter your full name" 
                    />
                    <input 
                        type="text" 
                        value={header.city} 
                        placeholder="Enter your city" 
                        onChange={(e) => setHeader({ ...header, city: e.target.value })}
                    />
                    <input 
                        type="email" 
                        value={header.email} 
                        placeholder="Enter your email" 
                        onChange={(e) => setHeader({...header, email: e.target.value})}
                    />
                    <input 
                        type="tel" 
                        value={header.phone} 
                        placeholder="Enter your phone number" 
                        onChange={(e) => setHeader({...header, phone: e.target.value})}
                    />
                    <input 
                        type="url" 
                        value={header.portfolio} 
                        placeholder="Enter your portfolio URL" 
                        onChange={(e) => setHeader({...header, portfolio: e.target.value})}
                    />
                    <button type="submit" className="btn-submit">Save Information</button>
                </form>
            )}
        </div>
    );
}

export default Header;
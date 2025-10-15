import { useState } from 'react';

function Summary({ summary, setSummary }) {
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
        <div className="summary">
            <h2>Professional Summary</h2>
            {submit ? (
                <div className="summary-info">
                    <p>{summary || "No summary provided."}</p>
                    <button onClick={handleEdit} className="btn-edit">Edit Summary</button>
                </div>
            ) : (
                <form onSubmit={handleSubmit}>
                    <textarea 
                        placeholder="Write a brief summary about your professional background, skills, and career objectives..."
                        value={summary}
                        onChange={(e) => setSummary(e.target.value)}
                        rows="6"
                    ></textarea>
                    <button type="submit" className="btn-submit">Save Summary</button>
                </form>
            )}        
        </div>
    );
}

export default Summary;
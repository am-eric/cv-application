import { useState } from "react";

function Education({ education, setEducation }) {
    const [submit, setSubmit] = useState(false);
    const [currentEntry, setCurrentEntry] = useState({
        school: "",
        degree: "",
        from: "",
        to: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (currentEntry.school || currentEntry.degree) {
            setEducation([...education, currentEntry]);
            setCurrentEntry({ school: "", degree: "", from: "", to: "" });
        }
        
        setSubmit(true);
    };

    const handleEdit = () => {
        setSubmit(false);
    };

    const handleDelete = (index) => {
        const newEducation = education.filter((_, i) => i !== index);
        setEducation(newEducation);
    };

    return (
        <div className="education">
            <h2>Educational Experience</h2>
            
            {submit ? (
                <div className="education-info-submitted">
                    {education.map((edu, index) => (
                        <div key={index} className="education-item">
                            <div className="item-header">
                                <p><strong>School:</strong> {edu.school}</p>
                                <button 
                                    onClick={() => handleDelete(index)}
                                    className="btn-delete"
                                >
                                    Delete
                                </button>
                            </div>
                            <p><strong>Degree:</strong> {edu.degree}</p>
                            <p><strong>Dates:</strong> {edu.from} - {edu.to}</p>
                        </div>
                    ))}
                    <button onClick={handleEdit} className="btn-edit">Add More Education</button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="education-form">
                    <input 
                        type="text"
                        value={currentEntry.school}
                        onChange={(e)=> setCurrentEntry({...currentEntry, school: e.target.value})}
                        placeholder="School Name"
                        required
                    />
                    <input 
                        type="text"
                        value={currentEntry.degree}
                        onChange={(e)=> setCurrentEntry({...currentEntry, degree: e.target.value})}
                        placeholder="Title of Study (Degree)"
                        required
                    />
                    <div className="date-inputs">
                        <input 
                            type="text"
                            value={currentEntry.from}
                            onChange={(e)=> setCurrentEntry({...currentEntry, from: e.target.value})}
                            placeholder="Date From"
                        />
                        <input 
                            type="text"
                            value={currentEntry.to}
                            onChange={(e)=> setCurrentEntry({...currentEntry, to: e.target.value})}
                            placeholder="Date To"
                        />
                    </div>
                    <button type="submit" className="btn-submit">Add Education</button>
                </form>
            )}
        </div>
    );
}

export default Education;
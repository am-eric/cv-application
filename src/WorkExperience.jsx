import { useState } from "react";

function WorkExperience({ workExperience, setWorkExperience }) {
    const [submit, setSubmit] = useState(false);
    const [currentEntry, setCurrentEntry] = useState({
        company: "",
        position: "",
        responsibilities: "",
        from: "",
        to: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (currentEntry.company || currentEntry.position) {
            setWorkExperience([...workExperience, currentEntry]);
            setCurrentEntry({ 
                company: "", 
                position: "", 
                responsibilities: "", 
                from: "", 
                to: "" 
            });
        }
        
        setSubmit(true);
    };

    const handleEdit = () => {
        setSubmit(false);
    };

    return (
        <div className="work-experience">
            <h2>Work Experience</h2>
            
            {submit ? (
                <div className="work-info-submitted">
                    {workExperience.map((work, index) => (
                        <div key={index} className="work-item">
                            <p><strong>Company:</strong> {work.company}</p>
                            <p><strong>Position:</strong> {work.position}</p>
                            <p><strong>Responsibilities:</strong> {work.responsibilities}</p>
                            <p><strong>Dates:</strong> {work.from} - {work.to}</p>
                        </div>
                    ))}
                    <button onClick={handleEdit} className="btn-edit">Add More Experience</button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="work-form">
                    <input 
                        type="text"
                        value={currentEntry.company}
                        onChange={(e)=> setCurrentEntry({...currentEntry, company: e.target.value})}
                        placeholder="Company Name"
                        required
                    />
                    <input 
                        type="text"
                        value={currentEntry.position}
                        onChange={(e)=> setCurrentEntry({...currentEntry, position: e.target.value})}
                        placeholder="Position Title"
                        required
                    />
                    <textarea
                        value={currentEntry.responsibilities}
                        onChange={(e)=> setCurrentEntry({...currentEntry, responsibilities: e.target.value})}
                        placeholder="Main Responsibilities"
                        rows="3"
                    />
                    <div className="date-inputs">
                        <input 
                            type="text"
                            value={currentEntry.from}
                            onChange={(e)=> setCurrentEntry({...currentEntry, from: e.target.value})}
                            placeholder="Start Date"
                        />
                        <input 
                            type="text"
                            value={currentEntry.to}
                            onChange={(e)=> setCurrentEntry({...currentEntry, to: e.target.value})}
                            placeholder="End Date"
                        />
                    </div>
                    <button type="submit" className="btn-submit">Add Experience</button>
                </form>
            )}
        </div>
    );
}

export default WorkExperience;
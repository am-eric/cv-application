import { useState } from 'react';
import './App.css';
import Navbar from './Navbar.jsx';
import Header from './Header.jsx';
import Summary from './Summary.jsx';
import Education from './Education.jsx';
import WorkExperience from './WorkExperience.jsx';

function App() {
  const [header, setHeader] = useState({
    name: "",
    city: "",
    email: "",
    phone: "",
    portfolio: ""
  });

  const [summary, setSummary] = useState("");
  const [education, setEducation] = useState([]);
  const [workExperience, setWorkExperience] = useState([]);

  return (
    <div className="App">
      <Navbar/>
      <div className="app-container">
        <div className="app-header">
          <h1>Welcome to CV Generator</h1>
          <h2>Build your professional CV in minutes</h2>
        </div>
        <div className="cv-form">
          <Header setHeader={setHeader} header={header}/>
          <Summary setSummary={setSummary} summary={summary}/>
          <Education setEducation={setEducation} education={education} />
          <WorkExperience setWorkExperience={setWorkExperience} workExperience={workExperience} />
        </div>
        
        {/* CV Preview Section */}
        <div className="cv-preview">
          <h2>CV Preview</h2>
          <div className="preview-content">
            <div className="preview-header">
              <h1>{header.name || "Your Name"}</h1>
              <div className="contact-info">
                <span>{header.city}</span> • 
                <span>{header.email}</span> • 
                <span>{header.phone}</span> • 
                <span>{header.portfolio}</span>
              </div>
            </div>
            
            <div className="preview-section">
              <h3>Summary</h3>
              <p>{summary || "Your professional summary will appear here..."}</p>
            </div>
            
            <div className="preview-section">
              <h3>Education</h3>
              {education.length > 0 ? (
                education.map((edu, index) => (
                  <div key={index} className="education-item">
                    <div className="item-header">
                      <strong>{edu.school}</strong>
                      <span>{edu.from} - {edu.to}</span>
                    </div>
                    <div>{edu.degree}</div>
                  </div>
                ))
              ) : (
                <p>No education added yet</p>
              )}
            </div>
            
            <div className="preview-section">
              <h3>Work Experience</h3>
              {workExperience.length > 0 ? (
                workExperience.map((work, index) => (
                  <div key={index} className="work-item">
                    <div className="item-header">
                      <strong>{work.company}</strong>
                      <span>{work.from} - {work.to}</span>
                    </div>
                    <div><em>{work.position}</em></div>
                    <p>{work.responsibilities}</p>
                  </div>
                ))
              ) : (
                <p>No work experience added yet</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
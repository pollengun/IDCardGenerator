import React, { useState, useEffect,useRef } from 'react';
import DataTable from './components/DataTable';
import TemplateSelector from './components/TemplateSelector';
import IDCardPreview from './components/IDCardPreview';
import PDFGenerator from './components/PDFGenerator';

import { FaSchool, FaSync, FaUserGraduate } from 'react-icons/fa';
import './index.css';




function App() {
  const cardRef = useRef(null);
  const [data, setData] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState(1);
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [loading, setLoading] = useState(true);

  const mockData = [
    {
        "name": "Ram Sharma",
        "role": "Student",
        "class": "8",
        "section": "A",
        "roll_no": "23"
    },
    {
        "name": "Sita KC",
        "role": "Teacher",
        "employee_id": "T-102"
    },
    {
        "name": "Hari Thapa",
        "role": "Staff",
        "employee_id": "S-101"
    }
];

  useEffect(() => {
    setTimeout(() => {
      setData(mockData);
      setLoading(false);
    }, 500);
  }, []);

  const getLayoutForTemplate = (templateId) => {
    return templateId === 2 || templateId === 4;
  };

  const reloadData = () => {
    setLoading(true);
    setTimeout(() => {
      setData(mockData);
      setLoading(false);
    }, 500);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p className="loading-text">Loading data...</p>
      </div>
    );
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="header-left">
              <div>
                <h1 className="header-title">School ID Card Generator</h1>
                
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">

          {/* Template Selection */}
          <div className="section-spacing">
            <TemplateSelector
              selectedTemplate={selectedTemplate}
              onSelectTemplate={setSelectedTemplate}
            />
          </div>

          {/* ID Cards Preview */}
          <div className="section-spacing">
            <IDCardPreview
              ref={cardRef}
              data={data}
              selectedTemplate={selectedTemplate}
              selectedPerson={selectedPerson}
            />
          </div>

          


          {/* Data Table and PDF Generator */}
          <div className="two-column-layout">
            <div className="column">
              <DataTable data={data} />
            </div>
            <div className="column">
            </div>
          </div>

          {/* Hidden ID Cards for PDF Generation */}
          <div className="hidden-cards">
            {data.map((person) => (
              <div key={person.id} id={`id-card-${person.id}`}>
                {/* IDCard will be rendered here */}
              </div>
            ))}
          </div>
        </div>
      </main>

     
    </div>
  );
}

export default App;
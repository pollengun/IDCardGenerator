import React from 'react';
import './TemplateSelector.css';

const templates = [
  {
    id: 1,
    name: "Modern Blue",
    type: "All",
    layout: "vertical",
    description: "Clean design with blue colors",
  },

  
  {
    id: 3,
    name: "Green Classic",
    type: "All",
    layout: "vertical",
    description: "Classic green theme",

  },
  {
    id: 4,
    name: "Premium Purple",
    type: "All",
    layout: "horizontal",
    description: "Premium gradient design",
    
  },
  {
    id: 5,
    name: "Minimalist",
    type: "All",
    layout: "vertical",
    description: "Simple and clean design",
  }
];

const TemplateSelector = ({ selectedTemplate, onSelectTemplate }) => {
  return (
    <div className="template-selector">
      <div className="template-header">
        <h2 className="template-title">Choose ID Card Template</h2>
      </div>
      <div className="template-grid">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => onSelectTemplate(template.id)}
            className={`template-card ${selectedTemplate === template.id ? 'selected' : ''}`}
          >
            <div className="template-card-content">
              <h3 className="template-name">{template.name}</h3>
              <p className="template-description">{template.description}</p>
              <div className="template-tag">
                {template.layout === 'vertical' ? 'Vertical' : 'Horizontal'}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TemplateSelector;
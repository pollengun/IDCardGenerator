import React from 'react';
import './IDCard.css';

const IDCard = ({ person, templateId, isHorizontal = false }) => {
  const getIDNumber = (person) => {
    return person.roll_no || person.employee_id || 'N/A';
  };

  const getClassSection = (person) => {
    if (person.role === 'Student') {
      return person.class && person.section ? `${person.class}-${person.section}` : 'N/A';
    }
    return 'N/A';
  };

  const getRoleBadgeClass = (role) => {
    switch(role) {
      case 'Student': return 'role-badge-student';
      case 'Teacher': return 'role-badge-teacher';
      case 'Staff': return 'role-badge-staff';
      default: return 'role-badge-default';
    }
  };

  const getTemplateClass = (templateId) => {
    switch(templateId) {
      case 1: return 'template-modern-student';
      case 2: return 'template-professional-teacher';
      case 3: return 'template-staff-id';
      case 4: return 'template-premium-all';
      case 5: return 'template-minimalist';
      default: return 'template-modern-student';
    }
  };

  const templateClass = getTemplateClass(templateId);

  if (isHorizontal) {
    return (
      <div className={`id-card-horizontal ${templateClass}`}>
        <div className="id-card-content-horizontal">
          <div className="id-card-left">
            <div className="id-card-header-horizontal">
              <h2 className="id-card-title">SCHOOL ID CARD</h2>
              <p className="id-card-subtitle">XYZ School</p>
            </div>
            
            <div className="id-card-details">
              <div className="detail-group">
                <p className="detail-label">Name</p>
                <p className="detail-value name-value">{person.name}</p>
              </div>
              
              <div className="detail-grid">
                <div className="detail-item">
                  <p className="detail-label">Role</p>
                  <p className="detail-value">{person.role}</p>
                </div>
                <div className="detail-item">
                  <p className="detail-label">ID Number</p>
                  <p className="detail-value">{getIDNumber(person)}</p>
                </div>
              </div>
              
              {person.role === 'Student' && (
                <div className="detail-group">
                  <p className="detail-label">Class & Section</p>
                  <p className="detail-value">{getClassSection(person)}</p>
                </div>
              )}
              
              <div className="id-card-footer">
                <p className="footer-text">Valid until: Dec 2026</p>
                <p className="footer-text">School Seal</p>
              </div>
            </div>
          </div>
          
          <div className="id-card-right">
            <div className="photo-container">
              <div className="photo-placeholder">
                <img
                  src={`/src/assets/default.webp`}
                  alt={person.name}
                  className="photo-img"
                />
              </div>
              <p className="photo-label">Photo</p>
            </div>
            
            <div className="barcode-container">
              <div className="barcode"></div>
              <p className="barcode-text">{getIDNumber(person)}</p>
            </div>
            
            <div className="role-badge-container">
              <div className={`role-badge ${getRoleBadgeClass(person.role)}`}>
                {person.role.toUpperCase()}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Vertical Layout
  return (
    <div className={`id-card-vertical ${templateClass}`}>
      <div className="id-card-header-vertical">
        <h2 className="id-card-title">SCHOOL ID CARD</h2>
        <p className="id-card-subtitle">XYZ School</p>
      </div>
      
      <div className="id-card-body">
        <div className="profile-section">
          <div className="photo-placeholder-vertical">
            <img
              src={`/src/assets/default.webp`}
              alt={person.name}
              className="photo-img-vertical"
            />
          </div>
          <div className="profile-info">
            <p className="detail-label">Name</p>
            <p className="detail-value name-value">{person.name}</p>
            <div className={`role-badge ${getRoleBadgeClass(person.role)}`}>
              {person.role.toUpperCase()}
            </div>
          </div>
        </div>
        
        <div className="details-section">
          <div className="detail-row">
            <span className="detail-label">ID Number</span>
            <span className="detail-value">{getIDNumber(person)}</span>
          </div>
          
          {person.role === 'Student' && (
            <div className="detail-row">
              <span className="detail-label">Class & Section</span>
              <span className="detail-value">{getClassSection(person)}</span>
            </div>
          )}
          
          <div className="detail-row">
            <span className="detail-label">Academic Year</span>
            <span className="detail-value">2025-2026</span>
          </div>
          
          <div className="detail-row">
            <span className="detail-label">Valid Until</span>
            <span className="detail-value">Dec 2026</span>
          </div>
        </div>
        
        <div className="barcode-section">
          <div className="barcode-vertical"></div>
          <p className="barcode-text">{getIDNumber(person)}</p>
        </div>
        
        <div className="id-card-footer-vertical">
          <p className="footer-text">Issued by XYZ School</p>
        </div>
      </div>
    </div>
  );
};

export default IDCard;
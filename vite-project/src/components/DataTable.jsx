import React from 'react';
import './DataTable.css';

const DataTable = ({ data }) => {
  const getBadgeClass = (role) => {
    switch(role) {
      case 'Student': return 'badge-student';
      case 'Teacher': return 'badge-teacher';
      case 'Staff': return 'badge-staff';
      default: return 'badge-gray';
    }
  };

  return (
    <div className="data-table-container">
      <div className="data-table-header">
        <h2 className="data-table-title">Student/Staff Data</h2>
        <p className="data-table-subtitle">Loaded from JSON file</p>
      </div>
      <div className="table-container">
        <table className="table data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Class/Section</th>
              <th>ID Number</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.id} className="data-table-row">
                <td>
                  <div className="data-table-cell-content">
                    <div className="data-table-name">
                      <div className="name-text">{item.name}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span className={`badge ${getBadgeClass(item.role)}`}>
                    {item.role}
                  </span>
                </td>
                <td className="data-table-class">
                  {item.class && item.section ? `${item.class}-${item.section}` : 'N/A'}
                </td>
                <td className="data-table-id">
                  {item.roll_no || item.employee_id || 'N/A'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;
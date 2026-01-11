import React, { useRef, useState } from "react";
import IDCard from './IDCard';
import { generatePdfFromElement } from './PDFGenerator';
import './IDCardPreview.css';

const IDCardPreview = ({ data, selectedTemplate, selectedPerson }) => {
  const previewRef = useRef(null);
  const [selectedCardId, setSelectedCardId] = useState(null);

  const getLayoutForTemplate = (templateId) => {
    return templateId === 2 || templateId === 4;
  };

  const getPersonId = (p) => {
    return p?.id ?? p?.employee_id ?? p?.roll_no ?? p?.name ?? p?.fullName;
  };

  const handleCardClick = (personId) => {
    setSelectedCardId((prev) => (prev === personId ? null : personId));
  };

  return (
    <div className="id-card-preview">
      <div className="preview-header">
        <div>
          <h2 className="preview-title">ID Card Preview</h2>
          <p className="preview-subtitle">Live preview of selected template</p>
        </div>
        <div className="preview-actions">
        </div>
      </div>
      
      <div ref={previewRef} className="preview-capture">
        {selectedPerson ? (
          <div className={`single-preview ${selectedCardId === getPersonId(selectedPerson) ? 'selected' : ''}`} data-person-id={getPersonId(selectedPerson)}>
            <IDCard
              person={selectedPerson}
              templateId={selectedTemplate}
              isHorizontal={getLayoutForTemplate(selectedTemplate)}
            />
          </div>
        ) : (
          <div className="grid-preview">
            {data.slice(0, 6).map((person) => {
              const pid = getPersonId(person);
              return (
                <div key={pid || person.name} className="preview-wrapper">
                  <div
                    className={`preview-item ${selectedCardId === pid ? 'selected' : ''}`}
                    data-person-id={pid}
                    onClick={() => handleCardClick(pid)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => { if (e.key === 'Enter') handleCardClick(pid); }}
                  >
                    <IDCard
                      person={person}
                      templateId={selectedTemplate}
                      isHorizontal={getLayoutForTemplate(selectedTemplate)}
                    />
                  </div>

                <div className="card-actions">
                  <button
                    className="btn-preview"
                    onClick={async (e) => {
                      e.stopPropagation();
                      const btn = e.currentTarget;
                      const pid = getPersonId(person);
                      console.debug('Preview clicked for person', pid, { person });

                      // Find the wrapper and then the card element inside it
                      const wrapper = btn.closest('.preview-wrapper');
                      let el = wrapper?.querySelector('[data-person-id]');

                      // Fallback: search by matching attribute value exactly under previewRef
                      if (!el && previewRef.current) {
                        const items = previewRef.current.querySelectorAll('[data-person-id]');
                        for (const node of items) {
                          if (String(node.getAttribute('data-person-id')) === String(pid)) {
                            el = node;
                            break;
                          }
                        }
                      }

                      // Last-resort fallback using querySelector
                      if (!el && previewRef.current) {
                        el = previewRef.current.querySelector(`[data-person-id="${pid}"]`) || previewRef.current.querySelector(`[data-person-id='${pid}']`);
                      }

                      if (!el) {
                        console.error('Could not find card element to preview', pid);
                        return;
                      }

                      console.debug('Found element for preview', el.getAttribute('data-person-id'));

                      // Open a blank tab synchronously to avoid popup blockers
                      const popup = window.open('', '_blank');
                      try {
                        await generatePdfFromElement(el, { openInNewTab: true, filename: `ID-Card-${(person.name || person.id || 'card').toString().replace(/\s+/g, '_')}.pdf`, single: true, popup });
                      } catch (err) {
                        if (popup) try { popup.close(); } catch (e) {}
                        console.error(err);
                      }
                    }}
                  >
                    Preview
                  </button>
                </div>

              </div>
              );
            })}
          </div>
        )}
      </div>


    </div>
  );
};

export default IDCardPreview;
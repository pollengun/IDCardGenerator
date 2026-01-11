import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export async function generatePdfFromElement(element, { openInNewTab = false, filename = 'ID-Card.pdf', single = true, popup = null } = {}) {
  if (!element) throw new Error('No element to capture');

  // If a popup was not supplied but user requested openInNewTab, open a blank tab synchronously to avoid popup blockers
  let popupWindow = popup || null;
  if (openInNewTab && !popupWindow) {
    try {
      popupWindow = window.open('', '_blank');
    } catch (e) {
      popupWindow = null;
    }
  }

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#ffffff',
  });

  const imgData = canvas.toDataURL('image/png');

  if (single) {
    const orientation = canvas.width > canvas.height ? 'l' : 'p';
    const pdf = new jsPDF(orientation, 'mm', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 10; // mm

    let imgWidth = pageWidth - margin * 2;
    let imgHeight = (canvas.height * imgWidth) / canvas.width;

    if (imgHeight > pageHeight - margin * 2) {
      imgHeight = pageHeight - margin * 2;
      imgWidth = (canvas.width * imgHeight) / canvas.height;
    }

    const x = (pageWidth - imgWidth) / 2;
    const y = (pageHeight - imgHeight) / 2;

    pdf.addImage(imgData, 'PNG', x, y, imgWidth, imgHeight);

    const blob = pdf.output('blob');
    const url = URL.createObjectURL(blob);

    if (popupWindow) {
      try {
        popupWindow.location.href = url;
        popupWindow.focus();
      } catch (e) {
        window.open(url, '_blank');
      }
    } else if (openInNewTab) {
      window.open(url, '_blank');
    } else {
      pdf.save(filename);
    }

    setTimeout(() => URL.revokeObjectURL(url), 10000);
    return url;
  }

  // Multi-page 'all' behavior
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
  const pageHeight = pdf.internal.pageSize.getHeight();

  let remainingHeight = pdfHeight;
  let page = 0;
  while (remainingHeight > 0) {
    const position = -page * (pageHeight - 20) + 10; // small overlap
    pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight);
    remainingHeight -= (pageHeight - 20);
    if (remainingHeight > 0) {
      pdf.addPage();
      page++;
    }
  }

  const blob = pdf.output('blob');
  const url = URL.createObjectURL(blob);

  if (popupWindow) {
    try {
      popupWindow.location.href = url;
      popupWindow.focus();
    } catch (e) {
      window.open(url, '_blank');
    }
  } else if (openInNewTab) {
    window.open(url, '_blank');
  } else {
    pdf.save(filename);
  }

  setTimeout(() => URL.revokeObjectURL(url), 10000);
  return url;
}

const PDFGenerator = ({ cardRef, downloadMode = 'all', selectedPerson, selectedCardId }) => {
  const generatePDF = async () => {
    if (!cardRef?.current) return;

    // Decide which element to capture
    let targetElement = null;
    console.debug('PDFGenerator: start', { downloadMode, selectedCardId, selectedPerson });

    if (downloadMode === 'single') {
      // Prefer an explicitly clicked card id
      if (selectedCardId) {
        targetElement = cardRef.current.querySelector(`[data-person-id="${selectedCardId}"]`) ||
                        cardRef.current.querySelector(`[data-person-id='${selectedCardId}']`);
      }

      // Next prefer the selectedPerson (from outside state)
      if (!targetElement && selectedPerson && selectedPerson.id) {
        targetElement = cardRef.current.querySelector(`[data-person-id="${selectedPerson.id}"]`);
      }

      // Fallbacks
      if (!targetElement) targetElement = cardRef.current.querySelector('.single-preview') || cardRef.current.querySelector('.preview-item');
    }
    if (!targetElement) targetElement = cardRef.current;

    if (!targetElement) return;

    try {
      // Ensure the element is visible for accurate rendering
      if (typeof targetElement.scrollIntoView === 'function') {
        targetElement.scrollIntoView({ behavior: 'auto', block: 'center' });
      }
    } catch (e) {
      /* ignore scroll errors */
    }

    console.debug('PDFGenerator: targetElement found', targetElement && targetElement.getAttribute && targetElement.getAttribute('data-person-id'));


    const canvas = await html2canvas(targetElement, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
    });

    const imgData = canvas.toDataURL("image/png");

    // Single-mode: fit to one page and do not slice
    if (downloadMode === 'single') {
      const orientation = canvas.width > canvas.height ? 'l' : 'p';
      const pdf = new jsPDF(orientation, 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 10; // mm

      // Compute image size to fit within page margins
      let imgWidth = pageWidth - margin * 2;
      let imgHeight = (canvas.height * imgWidth) / canvas.width;

      if (imgHeight > pageHeight - margin * 2) {
        imgHeight = pageHeight - margin * 2;
        imgWidth = (canvas.width * imgHeight) / canvas.height;
      }

      const x = (pageWidth - imgWidth) / 2;
      const y = (pageHeight - imgHeight) / 2;

      pdf.addImage(imgData, "PNG", x, y, imgWidth, imgHeight);

      // Filename handling
      let filename = 'ID-Card.pdf';
      if (selectedPerson) {
        const rawName = selectedPerson.name || selectedPerson.fullName || selectedPerson.id || 'single';
        const safeName = String(rawName).replace(/\s+/g, '_');
        filename = `ID-Card-${safeName}.pdf`;
      }

      pdf.save(filename);
      return;
    }

    // Multi-page 'all' mode: slice vertically across pages
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    const pageHeight = pdf.internal.pageSize.getHeight();

    let remainingHeight = pdfHeight;
    let page = 0;
    while (remainingHeight > 0) {
      const position = -page * (pageHeight - 20) + 10; // small overlap margin to avoid cutting content awkwardly
      pdf.addImage(imgData, "PNG", 0, position, pdfWidth, pdfHeight);
      remainingHeight -= (pageHeight - 20);
      if (remainingHeight > 0) {
        pdf.addPage();
        page++;
      }
    }

    // Make a filename: include name when single and available
    let filename = 'ID-Card.pdf';
    if (downloadMode === 'single' && selectedPerson) {
      const rawName = selectedPerson.name || selectedPerson.fullName || selectedPerson.id || 'single';
      const safeName = String(rawName).replace(/\s+/g, '_');
      filename = `ID-Card-${safeName}.pdf`;
    }

    pdf.save(filename);
  };

  const label = downloadMode === 'single' ? 'Download single card' : 'Download all visible';

  return (
    <button onClick={generatePDF}>
      {label}
    </button>
  );
};

export default PDFGenerator;

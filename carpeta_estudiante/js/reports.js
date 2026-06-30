const Reports = (() => {
  function buildPlainTextReport(report) {
    const lines = [];
    lines.push('REPORTE DE INTEGRIDAD - AGRODATA INTEGRIDAD PRO');
    lines.push('=================================================');
    lines.push(`Fecha de generación: ${new Date().toLocaleString()}`);
    lines.push('');
    lines.push(`Total de registros analizados: ${report.summary.total}`);
    lines.push(`Registros válidos: ${report.summary.valid}`);
    lines.push(`Advertencias: ${report.summary.warnings}`);
    lines.push(`Errores: ${report.summary.errors}`);
    lines.push(`Porcentaje de integridad: ${report.summary.integrityRate}%`);
    lines.push('');
    lines.push('PROBLEMAS DETECTADOS:');

    report.issues.forEach((issue, index) => {
      lines.push(`${index + 1}. [${issue.type.toUpperCase()}] ${issue.source} fila ${issue.rowNumber}: ${issue.message}`);
    });

    return lines.join('\n');
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }

  function exportTxt(report) {
    downloadFile('reporte_integridad.txt', buildPlainTextReport(report), 'text/plain;charset=utf-8');
  }

  function exportJson(report) {
    downloadFile('reporte_integridad.json', JSON.stringify(report, null, 2), 'application/json;charset=utf-8');
  }

  function exportPdf(report) {
    // Genera un PDF simple con el resumen y el detalle del reporte.
    const { jsPDF } = window.jspdf || {};

    if (!jsPDF) {
      Swal.fire({
        icon: 'error',
        title: 'jsPDF no disponible',
        text: 'No se encontró la librería necesaria para generar el PDF.'
      });
      return;
    }

    const doc = new jsPDF();
    const margin = 14;
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const maxWidth = pageWidth - (margin * 2);
    const lines = doc.splitTextToSize(buildPlainTextReport(report), maxWidth);

    doc.setFontSize(14);
    doc.text('Reporte de integridad', margin, 16);
    doc.setFontSize(10);

    let y = 24;
    lines.forEach(line => {
      if (y > pageHeight - 12) {
        doc.addPage();
        y = 16;
      }
      doc.text(line, margin, y);
      y += 5;
    });

    doc.save('reporte_integridad.pdf');
  }

  return { buildPlainTextReport, exportTxt, exportJson, exportPdf };
})();

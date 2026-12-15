import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { ITINERARY_DAYS } from '../data/itinerary';
import { TRAIN_OPTIONS_DEPARTURE, TRAIN_OPTIONS_RETURN, TRAIN_NOTE } from '../data/train';
import { ACCOMMODATION_OPTIONS, ACCOMMODATION_NOTE } from '../data/accommodation';

interface PDFGenerationOptions {
  filename?: string;
}

// Type-safe color tuples for jsPDF
type RGBColor = [number, number, number];

const darkNavy: RGBColor = [8, 12, 20];
const goaOrange: RGBColor = [255, 107, 53];
const goaTeal: RGBColor = [20, 184, 166];
const goaAmber: RGBColor = [245, 158, 11];
const white: RGBColor = [255, 255, 255];
const lightGray: RGBColor = [200, 200, 200];
const darkGray: RGBColor = [100, 100, 100];

export function generateItineraryPDF(options: PDFGenerationOptions = {}): jsPDF {
  const { filename = 'GOA-26-Trip-Itinerary.pdf' } = options;
  
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  const contentWidth = pageWidth - 2 * margin;
  
  let yPos = margin;

  // Helper functions
  const setTextColor = (color: RGBColor) => {
    doc.setTextColor(color[0], color[1], color[2]);
  };

  const setFillColor = (color: RGBColor) => {
    doc.setFillColor(color[0], color[1], color[2]);
  };

  const setDrawColor = (color: RGBColor) => {
    doc.setDrawColor(color[0], color[1], color[2]);
  };

  const addHeader = () => {
    // Background gradient bar
    setFillColor(goaOrange);
    doc.rect(0, 0, pageWidth, 45, 'F');
    
    setFillColor(goaAmber);
    doc.rect(0, 45, pageWidth, 5, 'F');
    
    // Title
    setTextColor(white);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(28);
    doc.text('GOA', margin, 25);
    
    doc.setFontSize(28);
    setTextColor(goaAmber);
    doc.text("'26", margin + 28, 25);
    
    doc.setFontSize(14);
    setTextColor(white);
    doc.setFont('helvetica', 'normal');
    doc.text('The Boys Trip \u2014 Mumbai to Goa Expedition', margin, 35);
    
    // Date badge
    setFillColor(darkNavy);
    doc.roundedRect(pageWidth - margin - 60, 12, 55, 12, 3, 3, 'F');
    setTextColor(goaOrange);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('MAR 18 - 22, 2026', pageWidth - margin - 55, 21);
  };

  const addSectionTitle = (title: string, icon: string = '') => {
    if (yPos > pageHeight - 40) {
      doc.addPage();
      yPos = margin;
    }
    
    setFillColor(goaOrange);
    doc.roundedRect(margin, yPos, 4, 8, 1, 1, 'F');
    
    setTextColor(white);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text(`${icon} ${title}`, margin + 8, yPos + 6);
    
    yPos += 14;
    
    // Underline
    setDrawColor(goaOrange);
    doc.setLineWidth(0.5);
    doc.line(margin, yPos, margin + 60, yPos);
    yPos += 6;
  };

  const addText = (text: string, fontSize: number = 10, isBold: boolean = false, color: RGBColor = white, indent: number = 0) => {
    if (yPos > pageHeight - 20) {
      doc.addPage();
      yPos = margin;
    }
    
    doc.setFont('helvetica', isBold ? 'bold' : 'normal');
    doc.setFontSize(fontSize);
    setTextColor(color);
    const lines = doc.splitTextToSize(text, contentWidth - indent);
    doc.text(lines, margin + indent, yPos);
    yPos += lines.length * fontSize * 0.45 + 2;
  };

  // ===== PAGE 1: HEADER & TRIP OVERVIEW =====
  addHeader();
  yPos = 60;

  // Trip Overview Box
  doc.setFillColor(14, 23, 38, 0.9);
  doc.roundedRect(margin, yPos, contentWidth, 35, 4, 4, 'F');
  setDrawColor(goaOrange);
  doc.setLineWidth(0.3);
  doc.roundedRect(margin, yPos, contentWidth, 35, 4, 4, 'S');
  
  const overviewY = yPos + 8;
  setTextColor(goaTeal);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('TRIP OVERVIEW', margin + 8, overviewY);
  
  const details = [
    { label: 'Dates:', value: '18 March \u2013 22 March 2026 (5 Days / 4 Nights)' },
    { label: 'Route:', value: 'Mumbai CSMT \u2192 Madgaon (Konkan Railway)' },
    { label: 'Transport:', value: 'Overnight Train (Konkan Kanya / Mangaluru / Vande Bharat / Jan Shatabdi)' },
    { label: 'Stay:', value: 'North Goa (Baga / Calangute / Candolim area)' },
    { label: 'Highlights:', value: 'Baga Beach, Tito\u2019s Lane, Anjuna, Vagator, Chapora Fort, Casino, Cabo de Rama, Agonda, Palolem' },
  ];
  
  details.forEach((d, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = margin + 8 + col * (contentWidth / 2);
    const y = overviewY + 7 + row * 8;
    
    setTextColor(darkGray);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text(d.label, x, y);
    
    setTextColor(white);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text(d.value, x, y + 4);
  });
  
  yPos += 45;

  // ===== TRAIN JOURNEY SECTION =====
  addSectionTitle('TRAIN JOURNEY OPTIONS', '\uD83D\uDE82');

  // Departure Trains
  addText('DEPARTURE \u2014 Mumbai to Goa (18 March 2026, Wednesday Night)', 10, true, goaAmber);
  
  const depTrainData = TRAIN_OPTIONS_DEPARTURE.map(t => [
    t.trainNumber,
    t.trainName,
    `${t.departureTime.slice(0,5)} (${parseInt(t.departureTime.slice(0,2), 10) >= 12 ? 'PM' : 'AM'})`,
    t.route,
    `${t.arrivalTime} (${t.arrivalDate})`,
  ]);
  
  autoTable(doc, {
    startY: yPos,
    head: [['Train No.', 'Train Name', 'Departure', 'Route', 'Arrival']],
    body: depTrainData,
    theme: 'striped',
    headStyles: { fillColor: goaOrange, textColor: white, fontStyle: 'bold', fontSize: 8 },
    bodyStyles: { textColor: white, fontSize: 8, fillColor: [19, 31, 51] },
    alternateRowStyles: { fillColor: [14, 23, 38] },
    columnStyles: { 0: { fontStyle: 'bold' } },
    margin: { left: margin, right: margin },
    tableWidth: 'auto',
  });
  
  yPos = (doc as any).lastAutoTable.finalY + 5;

  // Return Trains
  addText('RETURN \u2014 Goa to Mumbai (22 March 2026, Sunday)', 10, true, goaAmber);
  
  const retTrainData = TRAIN_OPTIONS_RETURN.map(t => [
    t.trainNumber,
    t.trainName,
    `${t.departureTime.slice(0,5)} (${parseInt(t.departureTime.slice(0,2), 10) >= 12 ? 'PM' : 'AM'})`,
    t.route,
    `${t.arrivalTime} (${t.arrivalDate})`,
  ]);
  
  autoTable(doc, {
    startY: yPos,
    head: [['Train No.', 'Train Name', 'Departure', 'Route', 'Arrival']],
    body: retTrainData,
    theme: 'striped',
    headStyles: { fillColor: goaTeal, textColor: white, fontStyle: 'bold', fontSize: 8 },
    bodyStyles: { textColor: white, fontSize: 8, fillColor: [19, 31, 51] },
    alternateRowStyles: { fillColor: [14, 23, 38] },
    columnStyles: { 0: { fontStyle: 'bold' } },
    margin: { left: margin, right: margin },
    tableWidth: 'auto',
  });
  
  yPos = (doc as any).lastAutoTable.finalY + 5;
  
  // Train Note
  doc.setFillColor(245, 158, 11, 0.15);
  doc.roundedRect(margin, yPos, contentWidth, 15, 3, 3, 'F');
  setTextColor(goaAmber);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('\u26A0 IMPORTANT NOTE:', margin + 4, yPos + 5);
  setTextColor(lightGray);
  doc.setFont('helvetica', 'normal');
  const noteLines = doc.splitTextToSize(TRAIN_NOTE, contentWidth - 8);
  doc.text(noteLines, margin + 4, yPos + 9);
  yPos += 20;

  // ===== ACCOMMODATION SECTION =====
  if (yPos > pageHeight - 60) {
    doc.addPage();
    yPos = margin;
  }
  
  addSectionTitle('ACCOMMODATION OPTIONS (North Goa)', '\uD83C\uDFE8');
  
  const accData = ACCOMMODATION_OPTIONS.map(a => [
    a.name,
    a.type,
    a.nearestBeach,
    a.priceRange,
  ]);
  
  autoTable(doc, {
    startY: yPos,
    head: [['Property', 'Type', 'Nearest Beach', 'Approx. Price (per person/night)']],
    body: accData,
    theme: 'striped',
    headStyles: { fillColor: goaOrange, textColor: white, fontStyle: 'bold', fontSize: 8 },
    bodyStyles: { textColor: white, fontSize: 8, fillColor: [19, 31, 51] },
    alternateRowStyles: { fillColor: [14, 23, 38] },
    columnStyles: { 0: { fontStyle: 'bold' } },
    margin: { left: margin, right: margin },
    tableWidth: 'auto',
  });
  
  yPos = (doc as any).lastAutoTable.finalY + 5;
  
  // Accommodation Note
  doc.setFillColor(245, 158, 11, 0.15);
  doc.roundedRect(margin, yPos, contentWidth, 15, 3, 3, 'F');
  setTextColor(goaAmber);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('\u26A0 IMPORTANT NOTE:', margin + 4, yPos + 5);
  setTextColor(lightGray);
  doc.setFont('helvetica', 'normal');
  const accNoteLines = doc.splitTextToSize(ACCOMMODATION_NOTE, contentWidth - 8);
  doc.text(accNoteLines, margin + 4, yPos + 9);
  yPos += 20;

  // ===== DAY-WISE ITINERARY =====
  ITINERARY_DAYS.forEach((day) => {
    if (yPos > pageHeight - 60) {
      doc.addPage();
      yPos = margin;
    }
    
    // Day Header
    doc.setFillColor(...darkNavy);
    doc.roundedRect(margin, yPos, contentWidth, 18, 3, 3, 'F');
    setDrawColor(goaOrange);
    doc.setLineWidth(0.5);
    doc.roundedRect(margin, yPos, contentWidth, 18, 3, 3, 'S');
    
    // Day badge
    setFillColor(goaOrange);
    doc.roundedRect(margin + 4, yPos + 3, 22, 12, 2, 2, 'F');
    setTextColor(white);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.text(`DAY ${day.dayNumber}`, margin + 7, yPos + 11);
    
    // Day title
    setTextColor(white);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text(day.title, margin + 32, yPos + 9);
    
    // Date & theme
    setTextColor(goaTeal);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text(`${day.dayOfWeek}, ${day.date}  |  ${day.theme}`, margin + 32, yPos + 15);
    
    yPos += 22;
    
    // Activities
    day.activities.forEach((activity) => {
      if (yPos > pageHeight - 25) {
        doc.addPage();
        yPos = margin;
      }
      
      // Time badge
      setFillColor(goaOrange);
      doc.roundedRect(margin, yPos, 28, 7, 2, 2, 'F');
      setTextColor(white);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7);
      doc.text(activity.time, margin + 3, yPos + 5);
      
      // Activity title
      setTextColor(white);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.text(activity.title, margin + 34, yPos + 5);
      
      // Location
      setTextColor(goaTeal);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.text(`\uD83D\uDCCD ${activity.location}`, margin + 34, yPos + 10);
      
      // Description
      setTextColor(lightGray);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      const descLines = doc.splitTextToSize(activity.description, contentWidth - 40);
      doc.text(descLines, margin + 34, yPos + 14);
      
      yPos += Math.max(12, descLines.length * 3.5 + 2);
    });
    
    yPos += 5;
  });

  // ===== FOOTER =====
  if (yPos > pageHeight - 30) {
    doc.addPage();
    yPos = margin;
  }
  
  yPos += 5;
  setDrawColor(goaOrange);
  doc.setLineWidth(0.5);
  doc.line(margin, yPos, pageWidth - margin, yPos);
  yPos += 5;
  
  setTextColor(darkGray);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text('Generated from GOA\u201926 Trip Portal  \u2022  https://goa-rsvp.rushil-salian.com/', margin, yPos);
  doc.text(`Generated on: ${new Date().toLocaleDateString('en-IN', { dateStyle: 'full', timeZone: 'Asia/Kolkata' })}`, margin, yPos + 5);
  
  // Save
  doc.save(filename);
  return doc;
}
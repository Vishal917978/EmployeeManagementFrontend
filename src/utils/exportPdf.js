import jsPDF from "jspdf";

const exportPDF = (data)=>{
  const doc = new jsPDF();

  data.forEach((d,i)=>{
    doc.text(`${d.date} - ${d.status}`,10,10+i*10);
  });

  doc.save("attendance.pdf");
};

export default exportPDF;
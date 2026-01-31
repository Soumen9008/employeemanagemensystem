import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { Employee } from '../types';

export const reportService = {
  // Generate Employee Directory PDF with ALL details
  generateEmployeeDirectoryPDF: (employees: Employee[]) => {
    const doc = new jsPDF('landscape');
    
    doc.setFontSize(18);
    doc.text('Employee Directory Report', 14, 22);
    doc.setFontSize(11);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 30);

    const tableData = employees.map(emp => [
      `${emp.firstName} ${emp.lastName}`,
      emp.email,
      emp.phone || 'N/A',
      emp.departmentName || '',
      emp.position,
      new Date(emp.dateOfJoining).toLocaleDateString(),
      `$${emp.salary.toLocaleString()}`,
      emp.status
    ]);

    autoTable(doc, {
      startY: 35,
      head: [['Name', 'Email', 'Phone', 'Department', 'Position', 'Joining Date', 'Salary', 'Status']],
      body: tableData,
      theme: 'striped',
      headStyles: { fillColor: [37, 99, 235] },
      styles: { fontSize: 8 }
    });

    doc.save(`employee-directory-${new Date().toISOString().split('T')[0]}.pdf`);
  },

  generateDepartmentReportPDF: (employees: Employee[]) => {
    const doc = new jsPDF();
    
    doc.setFontSize(18);
    doc.text('Department Report', 14, 22);
    doc.setFontSize(11);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 30);

    const deptGroups: { [key: string]: Employee[] } = {};
    employees.forEach(emp => {
      const dept = emp.departmentName || 'Unknown';
      if (!deptGroups[dept]) {
        deptGroups[dept] = [];
      }
      deptGroups[dept].push(emp);
    });

    const tableData = Object.entries(deptGroups).map(([dept, emps]) => {
      const avgSalary = emps.reduce((sum, e) => sum + e.salary, 0) / emps.length;
      return [
        dept,
        emps.length.toString(),
        emps.filter(e => e.status === 'Active').length.toString(),
        emps.filter(e => e.status === 'Inactive').length.toString(),
        `$${Math.round(avgSalary).toLocaleString()}`
      ];
    });

    autoTable(doc, {
      startY: 35,
      head: [['Department', 'Total', 'Active', 'Inactive', 'Avg Salary']],
      body: tableData,
      theme: 'striped',
      headStyles: { fillColor: [37, 99, 235] }
    });

    doc.save(`department-report-${new Date().toISOString().split('T')[0]}.pdf`);
  },

  generateSalaryReportPDF: (employees: Employee[]) => {
    const doc = new jsPDF();
    
    doc.setFontSize(18);
    doc.text('Salary Report', 14, 22);
    doc.setFontSize(11);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 30);

    const tableData = employees.map(emp => [
      `${emp.firstName} ${emp.lastName}`,
      emp.departmentName || '',
      emp.position,
      new Date(emp.dateOfJoining).toLocaleDateString(),
      `$${emp.salary.toLocaleString()}`
    ]);

    const totalSalary = employees.reduce((sum, emp) => sum + emp.salary, 0);

    autoTable(doc, {
      startY: 35,
      head: [['Name', 'Department', 'Position', 'Joining Date', 'Salary']],
      body: tableData,
      foot: [['', '', '', 'Total:', `$${totalSalary.toLocaleString()}`]],
      theme: 'striped',
      headStyles: { fillColor: [37, 99, 235] },
      footStyles: { fillColor: [37, 99, 235], fontStyle: 'bold' }
    });

    doc.save(`salary-report-${new Date().toISOString().split('T')[0]}.pdf`);
  },

  generateEmployeeDirectoryExcel: (employees: Employee[]) => {
    const worksheet = XLSX.utils.json_to_sheet(
      employees.map(emp => ({
        'Name': `${emp.firstName} ${emp.lastName}`,
        'Email': emp.email,
        'Phone': emp.phone || '',
        'Department': emp.departmentName || '',
        'Position': emp.position,
        'Date of Joining': new Date(emp.dateOfJoining).toLocaleDateString(),
        'Salary': emp.salary,
        'Status': emp.status,
        'Address': emp.address || '',
        'Date of Birth': emp.dateOfBirth ? new Date(emp.dateOfBirth).toLocaleDateString() : ''
      }))
    );

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Employees');
    XLSX.writeFile(workbook, `employee-directory-${new Date().toISOString().split('T')[0]}.xlsx`);
  },

  generateDepartmentExcel: (employees: Employee[]) => {
    const deptGroups: { [key: string]: Employee[] } = {};
    employees.forEach(emp => {
      const dept = emp.departmentName || 'Unknown';
      if (!deptGroups[dept]) {
        deptGroups[dept] = [];
      }
      deptGroups[dept].push(emp);
    });

    const data = Object.entries(deptGroups).map(([dept, emps]) => ({
      'Department': dept,
      'Total Employees': emps.length,
      'Active': emps.filter(e => e.status === 'Active').length,
      'Inactive': emps.filter(e => e.status === 'Inactive').length,
      'Average Salary': Math.round(emps.reduce((sum, e) => sum + e.salary, 0) / emps.length)
    }));

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Departments');
    XLSX.writeFile(workbook, `department-report-${new Date().toISOString().split('T')[0]}.xlsx`);
  },

  generateSalaryExcel: (employees: Employee[]) => {
    const worksheet = XLSX.utils.json_to_sheet(
      employees.map(emp => ({
        'Name': `${emp.firstName} ${emp.lastName}`,
        'Department': emp.departmentName || '',
        'Position': emp.position,
        'Date of Joining': new Date(emp.dateOfJoining).toLocaleDateString(),
        'Salary': emp.salary
      }))
    );

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Salaries');
    XLSX.writeFile(workbook, `salary-report-${new Date().toISOString().split('T')[0]}.xlsx`);
  },

  generateAttendanceReportPDF: async (startDate: string, endDate: string) => {
    const doc = new jsPDF('landscape');
    
    doc.setFontSize(18);
    doc.text('Attendance Report', 14, 22);
    doc.setFontSize(11);
    doc.text(`Period: ${new Date(startDate).toLocaleDateString()} to ${new Date(endDate).toLocaleDateString()}`, 14, 30);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 36);

    try {
      const { attendanceService } = await import('./attendanceService');
      const records = await attendanceService.getAttendanceReport(startDate, endDate);
      
      if (records.length === 0) {
        doc.setFontSize(12);
        doc.text('No attendance records found for this period.', 14, 50);
        doc.save(`attendance-report-${startDate}-to-${endDate}.pdf`);
        return;
      }

      const tableData = records.map((record: any) => [
        `${record.employee.firstName} ${record.employee.lastName}`,
        record.employee.department?.departmentName || 'N/A',
        record.employee.position,
        new Date(record.date).toLocaleDateString(),
        record.status,
        record.checkIn ? record.checkIn.toString() : 'N/A',
        record.checkOut ? record.checkOut.toString() : 'N/A'
      ]);

      autoTable(doc, {
        startY: 42,
        head: [['Employee', 'Department', 'Position', 'Date', 'Status', 'Check In', 'Check Out']],
        body: tableData,
        theme: 'striped',
        headStyles: { fillColor: [37, 99, 235] },
        styles: { fontSize: 8 }
      });

      doc.save(`attendance-report-${startDate}-to-${endDate}.pdf`);
    } catch (error) {
      console.error('Error generating attendance report:', error);
      alert('Failed to generate attendance report. Make sure you have attendance data saved.');
    }
  }
};
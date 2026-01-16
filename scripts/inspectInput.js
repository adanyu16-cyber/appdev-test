const XLSX = require('xlsx');
const filePath = 'C:\\Users\\Adam\\.gemini\\antigravity\\scratch\\mbti_calculator\\MBTI_5Q_Lookup_Template.xlsx';

const workbook = XLSX.readFile(filePath);
const sheet = workbook.Sheets['Input'];
const data = XLSX.utils.sheet_to_json(sheet, { header: 1 });

console.log('Input Sheet rows 5-25:');
console.log(JSON.stringify(data.slice(5, 25), null, 2));

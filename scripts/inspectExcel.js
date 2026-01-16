const XLSX = require('xlsx');
const filePath = 'C:\\Users\\Adam\\.gemini\\antigravity\\scratch\\mbti_calculator\\MBTI_5Q_Lookup_Template.xlsx';

try {
    const workbook = XLSX.readFile(filePath);
    console.log('Sheet Names:', workbook.SheetNames);

    workbook.SheetNames.forEach(name => {
        console.log(`\n--- Sheet: ${name} ---`);
        const sheet = workbook.Sheets[name];
        const data = XLSX.utils.sheet_to_json(sheet, { header: 1 });
        // Print first 10 rows
        console.log(JSON.stringify(data.slice(0, 15), null, 2));
    });

} catch (e) {
    console.error(e);
}

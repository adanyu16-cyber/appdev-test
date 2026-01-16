const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

const INPUT_FILE = 'C:\\Users\\Adam\\.gemini\\antigravity\\scratch\\mbti_calculator\\MBTI_5Q_Lookup_Template.xlsx';
const OUTPUT_FILE = path.join(__dirname, '../src/constants/quizData.ts');

function extract() {
    const workbook = XLSX.readFile(INPUT_FILE);

    // 1. Extract Questions from 'Input' sheet
    const inputSheet = workbook.Sheets['Input'];
    const inputData = XLSX.utils.sheet_to_json(inputSheet, { header: 1 });

    const questions = [];
    for (let i = 5; i <= 9; i++) {
        const row = inputData[i];
        if (!row || !row[1]) continue;

        const fullQuestion = row[1];
        const fullOptions = row[2];

        const titleMatch = fullQuestion.match(/【(.*?)】/);
        const title = titleMatch ? titleMatch[1] : fullQuestion.split('\n')[0];
        const description = fullQuestion.split('\n')[1] || '';

        const optionsRaw = fullOptions.split(/\n/);
        const options = optionsRaw.map(opt => {
            return opt.replace(/^[A-D]\.\s*/, '').trim();
        });

        questions.push({
            id: row[0],
            title,
            description,
            options
        });
    }

    // 2. Extract Lookup Logic from 'Lookup' sheet
    const lookupSheet = workbook.Sheets['Lookup'];
    const lookupData = XLSX.utils.sheet_to_json(lookupSheet, { header: 1 });

    // Map Key to Array of Results
    const lookupTable = {};

    lookupData.forEach(row => {
        const key = row[0];
        if (typeof key === 'string' && /^[A-D]-[A-D]-[A-D]-[A-D]-[A-D]$/.test(key)) {
            // Index 17 (Top1), 18 (Prob1), 19 (Top2), 20 (Prob2), 21 (Top3), 22 (Prob3)
            const top3 = [];
            if (row[17]) top3.push({ mbti: row[17], prob: row[18] });
            if (row[19]) top3.push({ mbti: row[19], prob: row[20] });
            if (row[21]) top3.push({ mbti: row[21], prob: row[22] });

            lookupTable[key] = top3;
        }
    });

    // 3. Generate TypeScript Content
    const tsContent = `export interface QuizQuestion {
  id: number;
  title: string;
  description: string;
  options: string[];
}

export interface MBTIResult {
  mbti: string;
  prob: number;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = ${JSON.stringify(questions, null, 2)};

export const MBTI_LOOKUP: Record<string, MBTIResult[]> = ${JSON.stringify(lookupTable, null, 2)};
`;

    fs.writeFileSync(OUTPUT_FILE, tsContent);
    console.log(`Generated ${OUTPUT_FILE}`);
}

extract();

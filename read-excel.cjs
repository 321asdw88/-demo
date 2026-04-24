const XLSX = require('xlsx');
const path = require('path');

const filePath = path.join(__dirname, '../data', '一冶园区运营管理平台功能清单.xlsx');
const workbook = XLSX.readFile(filePath);

console.log('=== 工作表列表 ===');
workbook.SheetNames.forEach((name, index) => {
  console.log(`${index + 1}. ${name}`);
});

console.log('\n=== 各工作表内容 ===');
workbook.SheetNames.forEach(name => {
  const sheet = workbook.Sheets[name];
  const data = XLSX.utils.sheet_to_json(sheet, { header: 1 });

  console.log(`\n【${name}】`);
  if (data.length > 0) {
    data.forEach((row, idx) => {
      if (idx < 30) {
        console.log(row.join(' | '));
      } else if (idx === 30) {
        console.log('... (更多内容省略)');
      }
    });
    console.log(`\n共 ${data.length} 行`);
  } else {
    console.log('(空表)');
  }
});

// 這一卷書的基本資料：書名、存檔名稱、封面經文
export const BOOK = {
  id: 'isaiah', // 和目錄 books.js、網址用同一個代號
  name: '以賽亞書',
  chapterCount: 66,
  saveKey: 'isaiah-journey',
  cover: { text: '我在這裡，請差遣我！', ref: '以賽亞書 6:8' }, // 信望愛站 FHL和合本
  closing: '以賽亞書六十六章，到這裡走完了',
};
// 六十六章照內容分成五段，章節頁先選哪一段
export const SECTIONS = [['異象', 1, 12], ['列國', 13, 27], ['倚靠', 28, 39], ['安慰', 40, 55], ['榮光', 56, 66]].map(([name, first, last]) => ({ name, first, last }));

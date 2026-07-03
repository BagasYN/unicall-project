export function normalizeText(text) {
  return text.toLowerCase().replace(/[.,!?;:()"'`]/g,"").replace(/[_-]+/g," ").replace(/\s+/g," ").trim();
}
export function normalizeWords(text) {
  const t = normalizeText(text);
  return t ? t.split(" ").filter(Boolean) : [];
}
export function convertTextToSibi(text, sibiWords) {
  const tokens = normalizeWords(text);
  const map = new Map(sibiWords.map(item => [normalizeText(item.word), item]));
  const maxLen = Math.max(1, ...sibiWords.map(item => normalizeWords(item.word).length));
  const results = [];
  let i = 0;
  while (i < tokens.length) {
    let found = null, lenFound = 0;
    for (let len = Math.min(maxLen, tokens.length - i); len >= 1; len--) {
      const phrase = tokens.slice(i, i + len).join(" ");
      if (map.has(phrase)) { found = map.get(phrase); lenFound = len; break; }
    }
    if (found) {
      results.push({ word: found.word, displayWord: found.displayWord || found.word, found:true, videoUrl:found.videoUrl, fileName:found.fileName });
      i += lenFound;
    } else {
      results.push({ word: tokens[i], displayWord: tokens[i], found:false, videoUrl:null, fileName:null });
      i += 1;
    }
  }
  return results;
}

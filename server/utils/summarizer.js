const summarizeText = (text, maxSentences = 2) => {
  if (!text) return "";

  const sentences = text
    .replace(/\n/g, " ")
    .split(".")
    .filter(s => s.trim().length > 20);

  return sentences.slice(0, maxSentences).join(". ") + ".";
};

module.exports = summarizeText;

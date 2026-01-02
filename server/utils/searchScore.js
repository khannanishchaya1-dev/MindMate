const getScore = (text, queryWords) => {
  let score = 0;
  const lowerText = text.toLowerCase();

  queryWords.forEach(word => {
    if (lowerText.includes(word)) {
      score += 1;
    }
  });

  return score;
};

module.exports = getScore;

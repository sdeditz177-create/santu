export const classifyLead = ({ interestedCourse, className, message }) => {
  const strongKeywords = ['fee', 'admission', 'demo', 'batch', 'neet', 'jee', 'board'];
  const text = `${interestedCourse} ${className} ${message}`.toLowerCase();
  const score = strongKeywords.reduce((acc, key) => acc + (text.includes(key) ? 1 : 0), 0);
  return score >= 2 ? 'Serious' : 'Casual';
};

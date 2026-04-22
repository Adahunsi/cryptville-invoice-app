/**
 * Generate a random invoice ID (e.g., AB1234)
 * Format: 2 letters + 4 random numbers
 */
export const generateId = () => {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const randomLetters = Array.from({ length: 2 }, () =>
    letters.charAt(Math.floor(Math.random() * letters.length))
  ).join('');
  
  const randomNumbers = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  
  return `${randomLetters}${randomNumbers}`;
};

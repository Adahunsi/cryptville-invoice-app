/**
 * Format date to readable string (e.g., "Jan 15, 2024")
 */
export const formatDate = (date) => {
  if (!date) return '';
  
  const dateObj = new Date(date);
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  
  return dateObj.toLocaleDateString('en-US', options);
};

/**
 * Format date to ISO string (YYYY-MM-DD)
 */
export const formatDateToISO = (date) => {
  if (!date) return '';
  
  const dateObj = new Date(date);
  return dateObj.toISOString().split('T')[0];
};

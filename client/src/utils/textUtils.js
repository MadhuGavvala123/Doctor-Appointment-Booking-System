// Utility function to capitalize first letter of each word
export const capitalizeWords = (str) => {
  if (!str) return str;
  return str
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

// Utility function to capitalize first letter only
export const capitalizeFirst = (str) => {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

// Utility function to handle input change with capitalization
export const handleInputChange = (e, setValue, capitalize = true) => {
  const value = e.target.value;
  if (capitalize) {
    setValue(capitalizeWords(value));
  } else {
    setValue(value);
  }
};

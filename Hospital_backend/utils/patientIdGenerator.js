module.exports.generatePatientId = () => {
  const letters = Math.random().toString(36).substring(2, 6).toUpperCase();
  const numbers = Math.floor(10000 + Math.random() * 90000);
  return `AIH-${letters}-${numbers}`;
};
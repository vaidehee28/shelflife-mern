const DAY = 86400000;

// Today's calendar date (YYYY-MM-DD) in the configured time zone
const today = () =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: process.env.APP_TIMEZONE || 'UTC',
    year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(new Date());

// Adds computed fields to a response; nothing is saved to the DB
module.exports = function withExpiry(doc) {
  const item = doc.toObject ? doc.toObject() : doc;
  const expiry = item.expiryDate.toISOString().slice(0, 10);
  const daysLeft = Math.round((Date.parse(expiry) - Date.parse(today())) / DAY);

  let status = 'Fresh';
  let statusColor = 'green';
  if (daysLeft < 0) [status, statusColor] = ['Expired', 'red'];
  else if (daysLeft <= item.alertDaysBefore) [status, statusColor] = ['Expiring Soon', 'amber'];

  return { ...item, daysLeft, status, statusColor };
};

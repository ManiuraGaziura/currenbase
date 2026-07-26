export const convertPLNToUSD = (PLN) => {
  if (typeof PLN === 'string' || typeof PLN === 'undefined') {
    return NaN;
  }

  if (typeof PLN !== 'number') {
    return 'Error';
  }

  const PLNtoUSD = Math.max(PLN, 0) / 3.5;

  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  });

  return formatter.format(PLNtoUSD).replace(/\u00a0/g, ' ');
};
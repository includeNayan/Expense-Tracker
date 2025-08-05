export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};


export const getInitials = (name) => {
  if(!name) return "";
  const words = name.split(" ");
  let initials = "";

  for(let i=0;i< Math.min(words.length,2); i++){
    initials+=words[i][0];
  }
  return initials.toUpperCase();
};

export function addThousandsSeparator(value) {
  if (value == null || isNaN(value)) return "";

  const [integer, decimal] = value.toString().split('.');

  const formattedInteger = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  return decimal ? `${formattedInteger}.${decimal}` : formattedInteger;
};

export const prepareExpenseBarChartData = (data = []) => {
  const chartData = data.map((item) => ({
    category: item?.category,
    amount: item?.amount,
  }));

  return chartData;
};
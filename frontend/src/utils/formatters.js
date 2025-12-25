
export const formatPhone = (value) => {
  if (!value) return '';
  
  const numbers = value.replace(/\D/g, '');
  if (!numbers) return '';
  
  if (numbers.length <= 1) return `+7 (${numbers}`;
  if (numbers.length <= 4) return `+7 (${numbers.slice(1, 4)}`;
  if (numbers.length <= 7) return `+7 (${numbers.slice(1, 4)}) ${numbers.slice(4, 7)}`;
  return `+7 (${numbers.slice(1, 4)}) ${numbers.slice(4, 7)}-${numbers.slice(7, 9)}-${numbers.slice(9, 11)}`;
};

export const unformatPhone = (phone) => {
  return phone.replace(/\D/g, '').replace(/^8/, '7');
};

export const getPhoneMaskHandler = (setValue) => {
  return (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (!value) {
      setValue('phone', '', { shouldValidate: false });
      return;
    }

    if (value[0] === '8') value = '7' + value.slice(1);
    if (value[0] !== '7') value = '7' + value;

    let formatted = '+7 ';
    if (value.length > 1) formatted += '(' + value.slice(1, 4);
    if (value.length >= 5) formatted += ') ' + value.slice(4, 7);
    if (value.length >= 8) formatted += '-' + value.slice(7, 9);
    if (value.length >= 10) formatted += '-' + value.slice(9, 11);

    setValue('phone', formatted, { shouldValidate: false });
  };
};

export const capitalizeName = (name) => {
  if (!name) return '';
  return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
};

export const formatDate = (date) => {
  if (!date) return '';
  return new Date(date).toLocaleDateString('ru-RU');
};
export function getCheckoutFieldError(fieldName, value) {
  const normalizedValue = String(value ?? '');

  if (fieldName === 'fullName' && normalizedValue.trim().length < 2) {
    return 'Enter your full name.';
  }

  if (fieldName === 'phone' && normalizedValue.replace(/\D/g, '').length < 7) {
    return 'Enter a phone number containing at least 7 digits.';
  }

  if (fieldName === 'deliveryAddress' && normalizedValue.trim().length < 8) {
    return 'Enter a complete delivery address.';
  }

  return '';
}

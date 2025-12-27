export function validatePassword(password) {
  if (password.length < 6) {
    return 'Password must be at least 6 characters';
  }
  if (!/[A-Z]/.test(password)) {
    return 'Password must contain at least one uppercase letter';
  }
  if (!/[a-z]/.test(password)) {
    return 'Password must contain at least one lowercase letter';
  }
  return null;
}

export function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email) ? null : 'Invalid email address';
}

export function validateNID(nid) {
  return nid && nid.length >= 10 ? null : 'Invalid NID number';
}

export function validateContact(contact) {
  const re = /^01[3-9]\d{8}$/;
  return re.test(contact) ? null : 'Invalid contact number';
}
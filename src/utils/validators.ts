import type { EmployeeFormData } from '../types/employee';

// One optional error message per form field.
// keyof = the field names, Record = one string for each name, Partial = every entry is optional.
export type EmployeeFormErrors = Partial<
  Record<keyof EmployeeFormData, string>
>;

// Something@something.something, with no spaces
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Only digits, 7 to 15 of them (for example "5551234567")
const PHONE_PATTERN = /^\d{7,15}$/;

// Normal text: letters (any language), with single spaces, dots, apostrophes or hyphens between words.
// \p{L} means "any letter" and the "u" flag turns that on. Numbers and symbols like @ or # are rejected.
const TEXT_PATTERN = /^\p{L}+([ .'-]+\p{L}+)*\.?$/u;

// Returns an error message if the text is empty or not normal text, otherwise undefined
function checkText(value: string, label: string): string | undefined {
  const text = value.trim();
  if (!text) {
    return `${label} is required`;
  }
  if (!TEXT_PATTERN.test(text)) {
    return `${label} can only have letters (no numbers or symbols)`;
  }
  return undefined;
}

// Checks the form and returns the errors. An empty object means the form is valid.
export function validateEmployeeForm(
  data: EmployeeFormData,
): EmployeeFormErrors {
  const errors: EmployeeFormErrors = {};

  errors.firstName = checkText(data.firstName, 'First name');
  errors.lastName = checkText(data.lastName, 'Last name');
  errors.department = checkText(data.department, 'Department');
  errors.title = checkText(data.title, 'Job title');
  errors.city = checkText(data.city, 'City');

  if (!data.email.trim()) {
    errors.email = 'Email is required';
  } else if (!EMAIL_PATTERN.test(data.email.trim())) {
    errors.email = 'Enter a valid email, like name@company.com';
  }
  if (!data.phone.trim()) {
    errors.phone = 'Phone is required';
  } else if (!PHONE_PATTERN.test(data.phone.trim())) {
    errors.phone = 'Phone can only have numbers (7 to 15 digits)';
  }

  return errors;
}

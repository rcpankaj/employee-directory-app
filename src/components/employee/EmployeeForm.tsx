import { useState, type SubmitEvent } from 'react';
import type { EmployeeFormData } from '../../types/employee';
import {
  validateEmployeeForm,
  type EmployeeFormErrors,
} from '../../utils/validators';
import { CARD_CLASSES } from '../../utils/styles';
import Button from '../common/Button';
import TextField from '../common/TextField';

interface EmployeeFormProps {
  initialValues: EmployeeFormData;
  submitLabel: string;
  onSubmit: (data: EmployeeFormData) => void;
  onCancel: () => void;
}

// The text fields in the form. "image" is not here: the form doesn't change it.
const FIELDS: {
  name: Exclude<keyof EmployeeFormData, 'image'>;
  label: string;
  type?: 'text' | 'email' | 'tel';
}[] = [
  { name: 'firstName', label: 'First name' },
  { name: 'lastName', label: 'Last name' },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel' },
  { name: 'department', label: 'Department' },
  { name: 'title', label: 'Job title' },
  { name: 'city', label: 'City' },
];

// Used for both Add and Edit: the page decides the starting values and what happens on submit.
function EmployeeForm({
  initialValues,
  submitLabel,
  onSubmit,
  onCancel,
}: EmployeeFormProps) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<EmployeeFormErrors>({});

  function handleChange(name: keyof EmployeeFormData, value: string) {
    const newValues = { ...values, [name]: value };
    setValues(newValues);
    // Only re-check a field that already shows an error, so the message
    // updates while the user fixes it. Other fields wait until they lose focus.
    if (errors[name]) {
      setErrors({ ...errors, [name]: validateEmployeeForm(newValues)[name] });
    }
  }

  // Runs when the user leaves a field (the "blur" event): check only that field
  function handleBlur(name: keyof EmployeeFormData) {
    setErrors({ ...errors, [name]: validateEmployeeForm(values)[name] });
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const foundErrors = validateEmployeeForm(values);
    setErrors(foundErrors);
    if (Object.values(foundErrors).some(Boolean)) {
      return;
    }
    // Save the text without extra spaces at the start or end
    onSubmit({
      ...values,
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      department: values.department.trim(),
      title: values.title.trim(),
      city: values.city.trim(),
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`${CARD_CLASSES} p-6 sm:p-8`}
    >
      <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
        {FIELDS.map((field) => (
          <TextField
            key={field.name}
            label={field.label}
            type={field.type}
            value={values[field.name]}
            onChange={(value) => handleChange(field.name, value)}
            onBlur={() => handleBlur(field.name)}
            error={errors[field.name]}
          />
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-3 border-t border-olive-card pt-6 dark:border-night-line">
        <Button type="submit">{submitLabel}</Button>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}

export default EmployeeForm;

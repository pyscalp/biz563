// src/components/FormField.jsx
import React from 'react';

/**
 * @typedef {Object} FormFieldProps
 * @property {string} label - The label for the input field.
 * @property {string} name - The name attribute for the input field (used by react-hook-form).
 * @property {'text' | 'email' | 'textarea' | 'tel'} type - The type of input field.
 * @property {Object} register - The register function from react-hook-form.
 * @property {Object} errors - The errors object from react-hook-form.
 * @property {string} [placeholder] - The placeholder text for the input.
 * @property {string} [className] - Additional CSS classes for the container.
 */

/**
 * Reusable FormField component integrated with React Hook Form.
 * @param {FormFieldProps} props
 */
const FormField = ({ label, name, type, register, errors, placeholder, className = '' }) => {
  const inputBaseStyles = 'mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary sm:text-sm';
  const errorStyles = errors[name] ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : '';

  return (
    <div className={`mb-4 ${className}`}>
      <label htmlFor={name} className="block text-sm font-medium text-dark">
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          rows="4"
          className={`${inputBaseStyles} ${errorStyles}`}
          placeholder={placeholder}
          {...register(name)}
        ></textarea>
      ) : (
        <input
          type={type}
          id={name}
          name={name}
          className={`${inputBaseStyles} ${errorStyles}`}
          placeholder={placeholder}
          {...register(name)}
        />
      )}
      {errors[name] && (
        <p className="mt-1 text-sm text-red-600">{errors[name].message}</p>
      )}
    </div>
  );
};

export default FormField;
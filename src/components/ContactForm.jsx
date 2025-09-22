import React from 'react';
import { useForm } from 'react-hook-form';
import FormField from './FormField';
import Button from './Button';

/**
 * @typedef {Object} ContactFormProps
 * @property {string} [className] - Additional CSS classes.
 */

/**
 * Contact form component with React Hook Form validation.
 * @param {ContactFormProps} props
 */
const ContactForm = ({ className = '' }) => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    console.log('Form submitted:', data);
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    reset(); // Reset form after submission
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={`bg-white p-8 rounded-lg shadow-lg ${className}`}>
      <h3 className="text-2xl font-bold text-dark mb-6 text-center">Kirim Pesan kepada Kami</h3>
      <FormField
        label="Nama Lengkap"
        name="name"
        type="text"
        placeholder="Masukkan nama lengkap Anda"
        register={register}
        errors={errors}
        rules={{ required: 'Nama lengkap wajib diisi' }}
      />
      <FormField
        label="Email"
        name="email"
        type="email"
        placeholder="Masukkan alamat email Anda"
        register={register}
        errors={errors}
        rules={{
          required: 'Email wajib diisi',
          pattern: {
            value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
            message: 'Alamat email tidak valid',
          },
        }}
      />
      <FormField
        label="Subjek"
        name="subject"
        type="text"
        placeholder="Subjek pesan Anda"
        register={register}
        errors={errors}
        rules={{ required: 'Subjek wajib diisi' }}
      />
      <FormField
        label="Pesan Anda"
        name="message"
        type="textarea"
        placeholder="Tulis pesan Anda di sini..."
        register={register}
        errors={errors}
        rules={{ required: 'Pesan wajib diisi', minLength: { value: 10, message: 'Pesan minimal 10 karakter' } }}
      />
      <Button type="submit" fullWidth className="mt-4">
        Kirim Pesan
      </Button>
    </form>
  );
};

export default ContactForm;
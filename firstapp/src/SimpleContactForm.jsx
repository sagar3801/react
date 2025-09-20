// SimpleContactForm.jsx
// Tailwind CSS required in your project for styling (create-react-app + Tailwind or Next.js with Tailwind)
// Copy this file to src/components/SimpleContactForm.jsx and import it where you need it.

import { useState } from 'react';

export default function SimpleContactForm() {
  const [form, setForm] = useState({
    firstName: '',
    middleName: '',
    lastName: '',
    phone: '',
    address: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: null }));
  };

  const validate = () => {
    const err = {};
    if (!form.firstName.trim()) err.firstName = 'First name is required';
    if (!form.lastName.trim()) err.lastName = 'Last name is required';
    if (!form.phone.trim()) err.phone = 'Phone number is required';
    else if (!/^\d{10}$/.test(form.phone.trim())) err.phone = 'Enter a 10-digit phone number';
    if (!form.address.trim()) err.address = 'Address is required';
    return err;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    setErrors(err);
    if (Object.keys(err).length === 0) {
      // For demo, we'll log the data and show a success message.
      // Replace this with an API call (fetch/axios) to send data to a server.
      console.log('Submitted data:', form);
      setSubmitted(true);
      // optionally clear the form
      // setForm({ firstName: '', middleName: '', lastName: '', phone: '', address: '' });
    } else {
      setSubmitted(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-8 p-6 bg-white rounded-2xl shadow">
      <h2 className="text-2xl font-semibold mb-4">Contact Form</h2>

      {submitted && (
        <div className="mb-4 p-3 bg-green-50 text-green-800 rounded">Form submitted successfully!</div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="firstName">First name</label>
            <input
              id="firstName"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded focus:outline-none focus:ring ${errors.firstName ? 'border-red-400' : 'border-gray-300'}`}
              placeholder="John"
            />
            {errors.firstName && <p className="text-xs text-red-600 mt-1">{errors.firstName}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="middleName">Middle name</label>
            <input
              id="middleName"
              name="middleName"
              value={form.middleName}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring"
              placeholder="M."
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="lastName">Last name</label>
            <input
              id="lastName"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded focus:outline-none focus:ring ${errors.lastName ? 'border-red-400' : 'border-gray-300'}`}
              placeholder="Doe"
            />
            {errors.lastName && <p className="text-xs text-red-600 mt-1">{errors.lastName}</p>}
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1" htmlFor="phone">Phone number</label>
          <input
            id="phone"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            inputMode="numeric"
            className={`w-full px-3 py-2 border rounded focus:outline-none focus:ring ${errors.phone ? 'border-red-400' : 'border-gray-300'}`}
            placeholder="9876543210"
          />
          {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1" htmlFor="address">Address</label>
          <textarea
            id="address"
            name="address"
            value={form.address}
            onChange={handleChange}
            rows={3}
            className={`w-full px-3 py-2 border rounded focus:outline-none focus:ring ${errors.address ? 'border-red-400' : 'border-gray-300'}`}
            placeholder="123 Main St, City, State"
          />
          {errors.address && <p className="text-xs text-red-600 mt-1">{errors.address}</p>}
        </div>

        <div className="flex items-center justify-end">
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 focus:outline-none focus:ring"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}

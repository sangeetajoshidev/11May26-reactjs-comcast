import React, { useState, ChangeEvent, SubmitEvent } from 'react';

// 1. Define the shape of our data and our errors
interface FormFields {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

// Partial allows us to have an empty object or just a few error keys
type FormErrors = Partial<Record<keyof FormFields, string>>;

const ValidatedForm: React.FC = () => {
  const [formData, setFormData] = useState<FormFields>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});

  // 2. Validation Logic
  const validate = (name: string, value: string): string => {
    switch (name) {
      case 'firstName':
      case 'lastName':
        return value.length < 2 ? 'Must be at least 2 characters' : '';
      case 'email':
        return !/\S+@\S+\.\S+/.test(value) ? 'Invalid email format' : '';
      case 'password':
        return value.length < 6 ? 'Password must be at least 6 characters' : '';
      case 'confirmPassword':
        return value !== formData.password ? 'Passwords do not match' : '';
      default:
        return '';
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    // Update data
    setFormData(prev => ({ ...prev, [name]: value }));

    // Update errors in real-time
    const errorMessage = validate(name, value);
    setErrors(prev => ({ ...prev, [name]: errorMessage }));
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Final check before submission
    const newErrors: FormErrors = {};
    Object.keys(formData).forEach((key) => {
      const field = key as keyof FormFields;
      const error = validate(field, formData[field]);
      if (error) newErrors[field] = error;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    console.log("Form is valid! Submitting...", formData);
  };

  return (
    <div style={{ maxWidth: '400px', margin: '20px auto', fontFamily: 'sans-serif' }}>
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        {/* Field Factory - reusable pattern */}
        {[
          { name: 'firstName', label: 'First Name', type: 'text' },
          { name: 'lastName', label: 'Last Name', type: 'text' },
          { name: 'email', label: 'Email', type: 'email' },
          { name: 'password', label: 'Password', type: 'password' },
          { name: 'confirmPassword', label: 'Confirm Password', type: 'password' },
        ].map((field) => (
          <div key={field.name}>
            <input
              type={field.type}
              name={field.name}
              placeholder={field.label}
              value={formData[field.name as keyof FormFields]}
              onChange={handleChange}
              style={{ 
                width: '100%', 
                padding: '8px', 
                borderColor: errors[field.name as keyof FormFields] ? 'red' : '#ccc' 
              }}
            />
            {errors[field.name as keyof FormFields] && (
              <span style={{ color: 'red', fontSize: '12px' }}>
                {errors[field.name as keyof FormFields]}
              </span>
            )}
          </div>
        ))}

        <button type="submit" style={{ padding: '10px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}>
          Create Account
        </button>
      </form>
    </div>
  );
};

export default ValidatedForm;
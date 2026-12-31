import { useState } from 'react';

export const useForm = (initialState = {}, validate = null) => {
    const [values, setValues] = useState(initialState);
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        
        setValues({
            ...values,
            [name]: type === 'checkbox' ? checked : value
        });

        // Mark field as touched
        setTouched({
            ...touched,
            [name]: true
        });

        // Clear error for this field
        if (errors[name]) {
            setErrors({
                ...errors,
                [name]: ''
            });
        }
    };

    const handleBlur = (e) => {
        const { name } = e.target;
        setTouched({
            ...touched,
            [name]: true
        });

        // Validate on blur if validation function provided
        if (validate) {
            const validationErrors = validate(values);
            setErrors(validationErrors);
        }
    };

    const resetForm = () => {
        setValues(initialState);
        setErrors({});
        setTouched({});
    };

    const setFieldValue = (name, value) => {
        setValues({
            ...values,
            [name]: value
        });
    };

    const isValid = () => {
        if (!validate) return true;
        const validationErrors = validate(values);
        return Object.keys(validationErrors).length === 0;
    };

    return {
        values,
        errors,
        touched,
        handleChange,
        handleBlur,
        resetForm,
        setFieldValue,
        isValid,
        setValues
    };
};
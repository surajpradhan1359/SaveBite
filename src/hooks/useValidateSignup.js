import { useState } from "react";

export const useValidateSignup = () => {
    const [errors, setErrors] = useState({
        name: "",
        email: "",
        password: "",
        location: ""
    });

    const validateForm = (fieldValue, fieldName) => {

        let regexforName = /^[A-Za-z\s]+$/; // Regular expression for alphabetic characters and spaces
        let regexforEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Regular expression for email format
        let regexforPassword = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/; // Regular expression for password (minimum 8 characters, at least one letter and one number)
        // Add validation logic here
        if (fieldName == "name") {
            let isValidName = regexforName.test(fieldValue);
            if (!isValidName) {
                setErrors((prevErrors) => ({
                    ...prevErrors,
                    name: "Only alphabetic characters and spaces are allowed"
                }));
            } else {
                setErrors((prevErrors) => ({
                    ...prevErrors,
                    name: ""
                }));
            }
        } else if (fieldName == "email") {
            let isValidEmail = regexforEmail.test(fieldValue);
            if (!isValidEmail) {
                setErrors((prevErrors) => ({
                    ...prevErrors,
                    email: "Please enter a valid email address"
                }));
            } else {
                setErrors((prevErrors) => ({
                    ...prevErrors,
                    email: ""
                }));
            }
        } else if (fieldName == "password") {
            let isValidPassword = regexforPassword.test(fieldValue);
            if (!isValidPassword) {
                setErrors((prevErrors) => ({
                    ...prevErrors,
                    password: "Password must be at least 8 characters long and include a letter, a number, and a special character"
                }));
            } else {
                setErrors((prevErrors) => ({
                    ...prevErrors,
                    password: ""
                }));
            }
        }
    }

    return { errors, validateForm };
}
//Fields Validations -

//Name
export const nameRegex = /^([A-Za-z]+\.\s?|[A-Za-z]+ ?){3,20}$/;
export const validateName = (name) => {
    if (name.trim() === "") {
        return { isValid: true, message: "" };
    }
    if (!nameRegex.test(name)) {
        return { isValid: false, message: "Min-3 and Max-20 characters allowed. Only letters (A-Z, a-z), single spaces, and dots are allowed." };
    }
    return { isValid: true, message: "" };
};

//Age





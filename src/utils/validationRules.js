
export const REQUIRED_COLUMNS = [
    'First Name',
    'Last Name',
    'Email',
    'Registration Status'
];

export const findMissingColumns = (headers) => {
    const updatedHeaders = headers.map((header) => header.trim().toLowerCase());
    const missingColumns = REQUIRED_COLUMNS.filter((requiredColumn) => {
        const normalizedColumn = requiredColumn.trim().toLowerCase();
        
        return !updatedHeaders.includes(normalizedColumn);
    });
    return missingColumns;
};

export const getFieldValue = (parsedRecord, expectedColumn) => {
    const columnNameArr = Object.keys(parsedRecord);
    const recordKey = columnNameArr.find((column) => column.trim().toLowerCase() === expectedColumn.trim().toLowerCase());
    if (recordKey === undefined) {
        return undefined;
    } else {
        return parsedRecord[recordKey];
    }
}

export const findMissingValues = (parsedRecord) => {
    const missingValues = REQUIRED_COLUMNS.filter((column) => {
        const tempValue = getFieldValue(parsedRecord, column);
        if (tempValue === undefined || tempValue === null || tempValue.trim() === '') {
            return true;
        } else {
            return false;
        }
    })
    return missingValues;
}

export const validateRows = (parsedRecords) => {
    const recordValidation = parsedRecords.map((record, index) => {
       const missingFields = findMissingValues(record);

       const email = getFieldValue(record, "Email");
       const hasEmail = !missingFields.includes("Email");
       const hasInvalidEmail = hasEmail && !isValidEmail(email);

       const recordObject = {
            rowNumber: index + 2,
            record: record,
            missingFields: missingFields,
            isValid: missingFields.length === 0 && !hasInvalidEmail,
            hasInvalidEmail,
       }
       return recordObject;
    });
    return recordValidation;
}

export const isValidEmail = (email) => {
    const trimmedEmail = email.trim();
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const emailValidation = emailRegex.test(trimmedEmail);
    return emailValidation;
}
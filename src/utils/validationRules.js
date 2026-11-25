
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
       const recordObject = {
            rowNumber: index + 2,
            record: record,
            missingFields: missingFields,
            isValid: missingFields.length === 0,
       }
       return recordObject;
    });
    return recordValidation;
}

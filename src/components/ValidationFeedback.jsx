

function ValidationFeedback({ missingColumns, recordCount, validatedRows }) {
    const hasMissingColumns = missingColumns.length > 0;
    const invalidRows = validatedRows.filter((row) => {
        return row.isValid === false
    });
    const validCount = validatedRows.length - invalidRows.length;
    
    return(
        <section aria-live="polite">
            {hasMissingColumns ? (
                    <>
                        <h3>Required columns are missing!</h3>
                        <p>Update your csv</p>
                        <ul>
                            {missingColumns.map((column) => (
                                <li key={column}>{column}</li>
                            ))}
                        </ul>
                    </>
                ) : (
                    <>
                        <h3>File structure looks good!</h3>
                        <p>All required columns were found.</p>
                        <p>{recordCount} records were successfully read.</p>
                        <p>Records with required values: {validCount}</p>
                        <p>Records missing required values: {invalidRows.length}</p>
                        <ul>
                            {invalidRows.map((row) => {
                                return <li key={row.rowNumber}>Row #{row.rowNumber} is missing: {row.missingFields.join(", ")}</li>
                            })}
                        </ul>
                    </>
                )}
        </section>
    );
}

export default ValidationFeedback;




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
                        <h3>{invalidRows.length > 0 ? "Some records need attention" : "All records passed current checks"}</h3>
                        <p>All required columns were found.</p>
                        <p>{recordCount} records were successfully read.</p>
                        <p>Records passing current checks: {validCount}</p>
                        <p>Records needing attention: {invalidRows.length}</p>
                        <ul>
                            {invalidRows.map((row) => {
                                return (
                                    <li key={row.rowNumber}>
                                        Row #{row.rowNumber}
                                        {row.missingFields.length > 0 && (
                                            <span>- Missing: {row.missingFields.join(', ')}</span>
                                        )}
                                        {row.hasInvalidEmail && (
                                            <span>- Invalid email format</span>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    </>
                )}
        </section>
    );
}

export default ValidationFeedback;


import styles from './ValidationFeedback.module.css';

function ValidationFeedback({ missingColumns, recordCount, validatedRows }) {
    const hasMissingColumns = missingColumns.length > 0;
    const invalidRows = validatedRows.filter((row) => {
        return row.isValid === false
    });
    const validCount = validatedRows.length - invalidRows.length;
    
    return(
        <section aria-live="polite" className={styles.validationSection}>
            <div className={styles.validationContent}>
                {hasMissingColumns ? (
                    <>
                        <h3 className={styles.validationHeader}>Required columns are missing!</h3>
                        <p className={styles.validationText}>Add the following required columns to your CSV, then upload it again.</p>
                        <ul className={styles.errorList}>
                            {missingColumns.map((column) => (
                                <li key={column} className={styles.summaryItem}>{column}</li>
                            ))}
                        </ul>
                    </>
                ) : (
                    <>  
                        <h3 className={styles.validationHeader}>{invalidRows.length > 0 ? "Some records need attention" : "All records passed current checks"}</h3>
                        <p className={styles.validationText}>All required columns were found.</p>
                        <div className={styles.validationSummary}>
                            <p className={styles.summaryItem}>Records checked: <strong>{recordCount}</strong></p>
                            <p className={styles.summaryItem}>Passed checks: <strong>{validCount}</strong></p>
                            <p className={styles.summaryItem}>Need attention: <strong>{invalidRows.length}</strong></p>
                        </div>
                        <ul className={styles.errorList}>
                            {invalidRows.map((row) => {
                                return (
                                    <li key={row.rowNumber} className={styles.errorItem}>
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
            </div>
        </section>
    );
}

export default ValidationFeedback;


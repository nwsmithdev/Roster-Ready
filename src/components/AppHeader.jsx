import { useState } from 'react';
import styles from './AppHeader.module.css';

function AppHeader() {

    const [ isHelpOpen, setIsHelpOpen ] = useState(false);

    return (
        <>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <div className={styles.brand}>
                        <span className={styles.logo} aria-hidden="true">✓</span>
                        <span className={styles.brandName}>RosterReady</span>
                    </div>

                    <button 
                        className={styles.helpButton} 
                        type="button" 
                        onClick={() => setIsHelpOpen((prev) => !prev)}
                        aria-controls="roster-help"
                        aria-expanded={isHelpOpen}
                    >
                        Help
                    </button>
                </div>
            </header>
            {isHelpOpen && (
                <section id="roster-help" className={styles.helpSection}>
                    <h2>How to use RosterReady:</h2>
                    <ul className={styles.helpList}>
                        <li>Select or drag and drop a CSV file, then click on Validate Roster.</li>
                        <li><strong>Required columns:</strong> First Name, Last Name, Email, Registration Status.</li>
                        <li>RosterReady checks for missing required columns, blank values, and basic formatting issues.</li>
                        <li>Correct issues in the original file, save it, then upload it again.</li>
                        <li>Files are processed in the browser and aren't sent to a server.</li>
                    </ul>
                    
                </section>
            )}
        </>
    );
}

export default AppHeader;
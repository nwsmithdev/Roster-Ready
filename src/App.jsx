import { useState } from 'react';
import AppHeader from './components/AppHeader';
import IntroSection from './components/IntroSection';
import FileUpload from './components/FileUpload';
import styles from './App.module.css';
import ValidationFeedback from './components/ValidationFeedback.jsx';
import { findMissingColumns, validateRows } from './utils/validationRules.js';
import Papa from 'papaparse';

function App() {

  const [ selectedFile, setSelectedFile ] = useState(null);
  const [ fileError, setFileError ] = useState("");
  const [ parsedRows, setParsedRows ] = useState([]);
  const [ missingColumns, setMissingColumns ] = useState([]);
  const [ hasValidated, setHasValidated ] = useState(false);
  const [ validatedRows, setValidatedRows ] = useState([]);

  const handleFileSelect = (file) => {
    if (!file) return;
    if (!file.name.toLowerCase().endsWith(".csv")) {
      setFileError("Please select a CSV file.");
      return;
    }
    setFileError("");
    setSelectedFile(file);
    setHasValidated(false);
    setMissingColumns([]);
    setParsedRows([]);
  }

  const handleFileRemove = () => {
    setSelectedFile(null);
    setFileError("");
    setHasValidated(false);
    setMissingColumns([]);
    setParsedRows([]);
  }

  const handleValidate = () => {
    if (!selectedFile) return;
    setFileError('');

    Papa.parse(selectedFile, {
      header: true,
      skipEmptyLines: true,
      error: () => {
        setFileError("Unable to open this file. Please select it again and retry.");
        setParsedRows([]);
        setValidatedRows([]);
        setMissingColumns([]);
        setHasValidated(false);
      },
      complete: (results) => {
        const records = results.data;

        if (results.errors.length > 0) {
          setFileError(
            "Unable to read this file correctly. Please check for unmatched quotation marks or rows with extra or missing values, then try to validate again."
          );
          setParsedRows([]);
          setValidatedRows([]);
          setMissingColumns([]);
          setHasValidated(false);
          return;
        }

        if (records.length === 0) {
          setFileError("This CSV contains no records. Add at least one row of data and try again.");
          setParsedRows([]);
          setValidatedRows([]);
          setHasValidated(false);
          setMissingColumns([]);
          return;
        }

        setParsedRows(records);
        const missing = findMissingColumns(results.meta.fields ?? []);
        setMissingColumns(missing);

        if (missing.length === 0) {
          const validation = validateRows(records);
          setValidatedRows(validation);
        } else {
          setValidatedRows([]);
        }

        setHasValidated(true);
      },
    });
  }

  return (
    <>
      <AppHeader/>
      <IntroSection/>
      <FileUpload
        selectedFile={selectedFile}
        onFileSelect={handleFileSelect}
        onFileRemove={handleFileRemove}
        fileError={fileError}
        onValidate={handleValidate}
      />
      {hasValidated && (
        <ValidationFeedback
          missingColumns={missingColumns}
          recordCount={parsedRows.length}
          validatedRows={validatedRows}
        />
      )}
    </>
  )
}

export default App

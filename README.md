# RosterReady

RosterReady is a browser-based CSV validation tool built with React. Its goal is to help users spot missing information and common formatting issues before a student roster moves to the processing phase. 

## What it does

- Select a CSV file or drag and drop it into the upload area
- Check for missing required columns
- Identify blank required values
- Check basic email formatting
- Shows how many records have passed checks vs how many will need attention
- Lists the affected records and what to fix
- Displays error messages for empty files and parsing errors
- Files are *only* processed within the browser for now

## Required Columns

Each CSV will need (at least) these four headers:
- First Name
- Last Name
- Email
- Registration Status

## Built with

- React
- JavaScript
- CSS Modules
- Papa Parse
- Vite
- ESLint

## To run locally

After cloning, install the dependencies:
`npm install`

Start the dev server:
`npm run dev`

## What's on the list for future iterations

- Downloadable error reports
- More in-depth validation checks and custom rulesets
- Duplicate detection
- Support for .xlsx files

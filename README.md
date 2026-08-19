# Document Generation Assignment

This project recreates the two reference PDF documents provided for the DIONA Forms & AI Internship screening assignment using HTML, CSS and JavaScript.

The documents are data-driven, allowing different datasets to generate different outputs while maintaining the required layout.

---

## Exercises

### Exercise 1 — Medical & Travel Expense Request

A two-page recreation of the provided Medical & Travel Expense Request.

Features:
- WCB logo and header
- Claim number and worker information
- Prescription Drugs
- Over-the-Counter Drugs
- Medical Supplies
- Parking expenses
- Mileage expenses
- Bus/Taxi expenses
- Dynamic table rows
- Footer and page numbers
- Print / Save as PDF

### Exercise 2 — Worker Progress Report

A three-page recreation of the provided Worker Progress Report.

Features:
- WCB logo and header
- Claim number and worker information
- Return-to-work information
- Working status
- Recovery information
- Pain scale
- Medical treatment
- Medication
- Home exercises
- Additional information
- Footer and page numbers
- Print / Save as PDF

---

## Dynamic PDF Elements

The following elements were identified as dynamic from the reference PDFs.

### Exercise 1 — Medical & Travel Expense Request

- Worker name
- Claim number
- Submission details
- Drug/item names
- Purchase dates
- Healthcare provider names
- Paid amounts
- Seller names
- Reasons for purchasing
- Parking information
- Meter information
- Mileage details
- Bus/Taxi details
- Number of records in each expense table

### Exercise 2 — Worker Progress Report

- Worker name
- Claim number
- Report date
- Return-to-work status
- Return-to-work date
- Working status
- Progress/comments
- Expected return date
- Concerns
- Employer contact information
- Recovery status
- Recovery comments
- Pain rating
- Medical treatment status
- Healthcare provider information
- Treatment dates
- Medication information
- Home exercise information
- Additional information

---

## Datasets

Multiple datasets are provided to demonstrate dynamic behavior.

### Exercise 1

- Dataset 1 — Original data
- Dataset 2 — Multiple expenses

The second dataset contains multiple records in the expense tables to demonstrate that the tables can handle different numbers of entries.

### Exercise 2

- Dataset 1 — Returned to work
- Dataset 2 — Not yet returned

Changing the dataset updates the form fields, selections, dates and other information.

---

## Assumptions

- The supplied PDFs were treated as the visual reference for the generated documents.
- Information that can change between submissions was treated as dynamic data.
- The WCB logo from the reference document was used as the document image.
- The browser print function was used to generate the final PDF output.
- The documents were designed for Letter-size pages.

---

## Challenges and Solutions

### 1. Dynamic Data

**Challenge:** The documents need to support different values and different numbers of records.

**Solution:** The data was separated from the document structure and stored in JavaScript datasets. Reusable JavaScript functions generate the required sections and table rows.

### 2. Page Layout

**Challenge:** Additional dynamic content could affect the page layout and footer position.

**Solution:** CSS page dimensions, spacing, page breaks and footer positioning were adjusted to maintain the required page structure.

### 3. PDF Pagination

**Challenge:** The browser print preview initially produced incorrect page breaks when more data was displayed.

**Solution:** The print layout and page dimensions were adjusted and tested with multiple datasets to maintain the required 2-page and 3-page outputs.

### 4. Reusable Tables

**Challenge:** Exercise 1 contains several tables with different columns.

**Solution:** A reusable JavaScript table-generation function was created so different table sections can be generated from their respective datasets.

---

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Browser Print / Save as PDF

---

## Project Structure

```text
DIONA-ASSIGNMENT/
│
├── exercise-1/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── assets/
│
├── exercise-2/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── assets/
│
├── videos/
│   ├── exercise-1-demo.mp4
│   └── exercise-2-demo.mp4
│
├── AI_PROMPTS.md
├── README.md
└── .gitignore
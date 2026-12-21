# JavaScript Experiment Lab

Practical Record / Project Documentation  
**Topics:** Functions · Arrays · Strings · Objects · File Handling

## 1. Aim
To design and implement a browser-based application demonstrating JavaScript functions, arrays, strings, objects, and file handling through student-record management.

## 2. Objectives
1. Create reusable functions for calculations and display.
2. Store and manipulate records using arrays.
3. Process and search text using string methods.
4. Represent student records as JavaScript objects.
5. Import and export data using JSON and browser file APIs.
6. Publish the application using GitHub Pages.

## 3. Requirements
- Modern web browser
- Text editor
- GitHub account (for deployment)

No server, database, Node.js installation, or external library is required.

## 4. Project Description
The **Student Record Explorer** allows users to:
- Add, search, and delete student records
- Calculate summary statistics (record count, average, highest mark)
- Export records as JSON
- Import and validate a previously exported JSON file

## 5. Project Structure
```text
javascript-experiment-lab/
|-- index.html
|-- style.css
|-- script.js
|-- README.md
```

## 6. Concepts and Implementation

### 6.1 Functions
A function is a reusable block of code that performs a specific task.

```javascript
function getGrade(mark) {
  if (mark >= 90) return "A+";
  if (mark >= 80) return "A";
  if (mark >= 70) return "B";
  if (mark >= 60) return "C";
  if (mark >= 50) return "D";
  return "Needs practice";
}
```
Other functions calculate the average, find the highest mark, render records, and refresh the view.

### 6.2 Arrays
An array stores an ordered collection of values. Student objects are stored in an array using `push()`, `forEach()`, `filter()`, `reduce()`, and `map()`.

```javascript
const students = [
  { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },
  { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 }
];

students.push(newStudent);
```

### 6.3 Strings
Strings represent text. `trim()` removes surrounding whitespace, `toLowerCase()` standardises case, and `includes()` checks for matches.

```javascript
const searchText = query.trim().toLowerCase();
const found = name.toLowerCase().includes(searchText);
```

### 6.4 Objects
An object stores related data as key-value properties.

```javascript
const student = {
  id: 1,
  name: "Asha",
  subject: "Computer Science",
  mark: 92
};

console.log(student.name);
```

### 6.5 File Handling
The browser File API reads user-selected files, JSON methods convert between text and JavaScript data, and `Blob` creates downloadable content.

```javascript
const jsonText = JSON.stringify(students, null, 2);
const text = await file.text();
const records = JSON.parse(text);
const blob = new Blob([jsonText], { type: "application/json" });
```
Imported data is validated before use, and only user-selected files are read.

## 7. Procedure
1. Open `index.html` in a modern browser.
2. Observe the sample student records.
3. Add a student name, subject, and mark.
4. Search by student name or subject.
5. Check the record count, average, and highest mark.
6. Delete a record and verify the updated results.
7. Download the records as JSON.
8. Import the saved JSON file.
9. Test an invalid file and check the validation message.
10. Reset the sample data.

## 8. Run Locally
Download and extract the project, then open `index.html` in a browser. No installation is required.

## 9. Publish Using GitHub Pages
1. Create a GitHub repository named `javascript-experiment-lab`.
2. Upload all four project files to the repository root.
3. Go to **Settings > Pages**.
4. Select **Deploy from a branch**.
5. Choose the `main` branch and `/(root)` folder.
6. Save and wait for deployment.

Expected URL pattern: `https://YOUR-USERNAME.github.io/javascript-experiment-lab/`

## 10. Expected Result
A working web application displays student records and supports adding, searching, deleting, summary calculations, JSON export, and JSON import.

## 11. Suggested Assessment
| Component | Marks |
| --- | ---: |
| Functions | 10 |
| Arrays | 10 |
| String manipulation | 10 |
| Objects | 10 |
| File import/export | 10 |
| **Total** | **50** |

## 12. Extension Activities
- Edit existing records
- Sort records
- Subject-wise averages
- CSV export
- Browser `localStorage` persistence

## 13. Conclusion
The experiment demonstrates practical use of JavaScript functions, arrays, strings, and objects in a browser-based app, along with JSON import/export and static hosting via GitHub Pages without a backend server.

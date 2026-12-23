let students = [
    {
        id:1,
        Name:"Ram",
        Dept:"CSE",
        Marks:100
    }
];

const search_section_display = document.querySelector("#search-section-display");
const search_section_display_table = document.querySelector("#search-section-display-table");

const row = document.createElement("tr");
row.textContent = "Ram";
search_section_display_table.append(row);
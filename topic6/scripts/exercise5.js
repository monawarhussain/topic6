function generateTable() {
    const size = Number.parseInt(prompt("Enter the size of the multiplication table:"), 10);
    if (!Number.isInteger(size) || size < 1) {
        document.getElementById('output').innerHTML = '<p>Please enter a positive integer.</p>';
        return;
    }

    let html = `<caption>Multiplication Table</caption><thead><td>×</td>`;

    // Header row
    for (let i = 1; i <= size; i++) {
        html += `<td>${i}</td>`;
    }
    html += '</thead>';

    // Data rows
    for (let i = 1; i <= size; i++) {
        html += `<tr><td class="row-header">${i}</td>`;
        for (let j = 1; j <= size; j++) {
            html += `<td class="cell">${i * j}</td>`;
        }
        html += '</tr>';
    }
    html += '<tfoot><td colspan="' + (size + 1) + '">JavaScript</td></tfoot>';

    document.getElementById('output').innerHTML = html;
}

// Generate on load
window.addEventListener('DOMContentLoaded', generateTable);

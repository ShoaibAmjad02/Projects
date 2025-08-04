document.getElementById('expense-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('entry-name').value;
    const amount = parseFloat(document.getElementById('entry-amount').value);
    const type = document.getElementById('entry-type').value;

    // Validate name and amount
    if (name && !isNaN(amount)) {
        // Add entry to table
        addEntry(name, amount, type);
        // Update the summary
        updateSummary();
    }

    // Reset the form
    resetForm();
});

// Function to add a new entry to the table
function addEntry(name, amount, type) {
    const row = document.createElement('tr');
    let icon = "";

    // If it's Income, show the checkmark icon
    if (type === 'Income') {
        icon = "<i class='bx bx-right-top-arrow-circle checkmark' id='green'></i>";
    }
    // If it's Expense, show the downward arrow icon
    else if (type === 'Expense') {
        icon = "<i class='bx bx-right-down-arrow-circle down-arrow' id='red'></i>";
    }

    row.innerHTML = `
        <td>${name}</td>
        <td>$${amount.toFixed(2)}</td>
        <td>${icon}</td>  <!-- Show only the icon, no text -->
        <td><i class='bx bxs-message-x' onclick="deleteEntry(this)"id='delete'></i></td>
    `;
    document.getElementById('entries-list').appendChild(row);
}

// Function to delete an entry from the table
function deleteEntry(button) {
    button.closest('tr').remove();
    updateSummary();
}

// Function to update the total income, expenses, and remaining balance
function updateSummary() {
    let totalIncome = 0;
    let totalExpenses = 0;

    const entries = document.querySelectorAll('#entries-list tr');

    entries.forEach(entry => {
        const amount = parseFloat(entry.cells[1].textContent.replace('$', ''));
        const type = entry.cells[2].innerHTML.includes('bx-right-top-arrow-circle') ? 'Income' : 'Expense';

        if (type === 'Income') {
            totalIncome += amount;
        } else {
            totalExpenses += amount;
        }
    });

    const remainingBalance = totalIncome - totalExpenses;

    document.getElementById('total-income').textContent = totalIncome.toFixed(2);
    document.getElementById('total-expenses').textContent = totalExpenses.toFixed(2);
    document.getElementById('remaining-balance').textContent = remainingBalance.toFixed(2);
}

// Function to reset the form after submitting
function resetForm() {
    document.getElementById('expense-form').reset();
}

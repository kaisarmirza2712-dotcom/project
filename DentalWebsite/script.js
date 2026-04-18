function addTool() {
    // 1. Get values from the inputs
    const nameInput = document.getElementById('toolName');
    const name = nameInput.value;
    const qty = document.getElementById('quantity').value;
    const status = document.getElementById('status').value;
    const lastDate = document.getElementById('lastDate').value;
    const table = document.getElementById('inventoryTable').getElementsByTagName('tbody')[0];

    // 2. Simple Validation
    if (name === "" || qty === "") {
        alert("Please enter the instrument name and quantity.");
        return;
    }

    // 3. Create a new row in the table
    let newRow = table.insertRow();
    
    // 4. Logic for Safety Alerts
    let alertMsg = "Safe / Ready";
    let alertClass = "safe";

    if (parseInt(qty) < 5) {
        alertMsg = "LOW STOCK";
        alertClass = "danger";
    } else if (status === "Dirty") {
        alertMsg = "BIOHAZARD - CLEAN NOW";
        alertClass = "danger";
    } else if (status === "In-Use") {
        alertMsg = "Occupied";
        alertClass = "warning";
    }

    // 5. Insert data into the row
    newRow.innerHTML = `
        <td style="font-weight: 600;">${name}</td>
        <td>${qty}</td>
        <td>${status}</td>
        <td>${lastDate ? lastDate : "N/A"}</td>
        <td><span class="${alertClass}">${alertMsg}</span></td>
    `;

    // 6. SMART FEATURE: Add new tool to the suggestion list if it's not there
    updateSurgicalDatabase(name);

    // 7. Reset inputs for the next entry
    nameInput.value = "";
    document.getElementById('quantity').value = "";
    document.getElementById('lastDate').value = "";
}

// Function to dynamically add new tool names to the Google-style suggestion list
function updateSurgicalDatabase(newName) {
    const list = document.getElementById('instrumentList');
    const options = list.options;
    let alreadyExists = false;

    for (let i = 0; i < options.length; i++) {
        if (options[i].value.toLowerCase() === newName.toLowerCase()) {
            alreadyExists = true;
            break;
        }
    }

    if (!alreadyExists) {
        const newOption = document.createElement('option');
        newOption.value = newName;
        list.appendChild(newOption);
    }
}
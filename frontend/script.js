// Global variables
let allStudents = [];
let allItems = [];

// DOM Elements
const fileInput = document.getElementById('fileInput');
const fileName = document.getElementById('fileName');
const uploadBtn = document.getElementById('uploadBtn');
const loading = document.getElementById('loading');
const results = document.getElementById('results');
const studentsTableBody = document.getElementById('studentsTableBody');
const itemsTableBody = document.getElementById('itemsTableBody');
const studentCount = document.getElementById('studentCount');
const itemCount = document.getElementById('itemCount');

// Event Listeners
fileInput.addEventListener('change', handleFileSelect);
uploadBtn.addEventListener('click', handleUpload);

// File selection handler
function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        fileName.textContent = file.name;
        uploadBtn.disabled = false;
    } else {
        fileName.textContent = 'Fayl tanlash';
        uploadBtn.disabled = true;
    }
}

// Upload handler
async function handleUpload() {
    const file = fileInput.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    uploadBtn.disabled = true;
    loading.style.display = 'flex';

    try {
        const response = await fetch('http://127.0.0.1:8000/api/rasch-model/excel-import', {
    method: 'POST',
    body: formData
});

        if (!response.ok) {
            throw new Error('Server xatosi: ' + response.status);
        }

        const data = await response.json();
        displayResults(data);

    } catch (error) {
        console.error('Xato:', error);
        alert('Xatolik yuz berdi: ' + error.message);
    } finally {
        loading.style.display = 'none';
        uploadBtn.disabled = false;
    }
}

// Display results
function displayResults(data) {
    allStudents = data.students || [];
    allItems = data.items || [];

    results.style.display = 'block';

    renderStudentsTable(allStudents);
    renderItemsTable(allItems);

    studentCount.textContent = `${allStudents.length} ta`;
    itemCount.textContent = `${allItems.length} ta`;
}

// Render students table
function renderStudentsTable(students) {
    if (students.length === 0) {
        studentsTableBody.innerHTML = '';
        return;
    }

    studentsTableBody.innerHTML = students.map((student, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${escapeHtml(student.name)}</td>
            <td>${student.ability.toFixed(3)}</td>
            <td>${student.z_score.toFixed(2)}</td>
            <td>${student.t_score.toFixed(2)}</td>
            <td>${escapeHtml(student.grade)}</td>
        </tr>
    `).join('');
}

// Render items table
function renderItemsTable(items) {
    if (items.length === 0) {
        itemsTableBody.innerHTML = '';
        return;
    }

    itemsTableBody.innerHTML = items.map((item, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${escapeHtml(item.item)}</td>
            <td>${item.difficulty.toFixed(3)}</td>
            <td>${item.correct_count}</td>
            <td>${item.correct_percent.toFixed(1)}%</td>
        </tr>
    `).join('');
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Optional: load demo data for testing without server
function loadDemoData() {
    const demoData = {
        "students": [
            {"name": "STUDENT1", "ability": 4.618, "z_score": 3.37, "t_score": 83.68, "grade": "A+"},
            {"name": "STUDENT2", "ability": 3.886, "z_score": 2.74, "t_score": 77.41, "grade": "A+"}
        ],
        "items": [
            {"item": "Q1", "difficulty": -1.96, "correct_count": 449, "correct_percent": 89.8},
            {"item": "Q2", "difficulty": -2.417, "correct_count": 465, "correct_percent": 93.0}
        ]
    };
    displayResults(demoData);
}

// Uncomment to test with demo data
// loadDemoData();

async function fetchData() {
    const loadingDiv = document.getElementById('loading');
    const dataBody = document.getElementById('dataBody');

    try {
        // 1. Show loading indicator
        loadingDiv.style.display = 'block';

        // 2. Fetch data from API
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const users = await response.json();

        // 3. Render the data
        renderData(users);

    } catch (error) {
        console.error('Error fetching data:', error);
        alert("Failed to fetch data. Check your internet connection.");
    } finally {
        // 4. Hide loading indicator
        loadingDiv.style.display = 'none';
    }
}

function renderData(data) {
    const dataBody = document.getElementById('dataBody');
    dataBody.innerHTML = ''; // Clear previous content

    data.forEach(user => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
        `;
        dataBody.appendChild(row);
    });
}

// Start the process
fetchData();
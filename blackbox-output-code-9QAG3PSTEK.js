// Function to get and update view count from local storage
function updateViewCount() {
    let count = localStorage.getItem('pageViews') || 0; // Get stored count or default to 0
    count = parseInt(count) + 1; // Increment
    localStorage.setItem('pageViews', count); // Store back
    document.getElementById('viewCount').innerText = count; // Display
}

// Run on page load
window.onload = updateViewCount;
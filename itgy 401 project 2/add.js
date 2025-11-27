document.addEventListener('DOMContentLoaded', () => {
    // Select all navigation items
    const navItems = document.querySelectorAll('.nav-item');
    
    // Define the hover and default colors
    const hoverColor = '#007bff'; // Blue for hover
    // The default color is pulled from the data-color attribute on the element (which is yellow)

    // Function to handle the hover-in effect
    const handleMouseOver = (event) => {
        // Only change background if it's not the currently active tab (to preserve the yellow on HOME)
        if (!event.currentTarget.classList.contains('active-tab')) {
            event.currentTarget.style.backgroundColor = hoverColor;
            event.currentTarget.style.color = 'white'; // Change text color for contrast
        }
    };

    // Function to handle the hover-out effect
    const handleMouseOut = (event) => {
        const defaultColor = event.currentTarget.getAttribute('data-color');
        
        // Reset the background to its default yellow only if it's not the active tab
        if (event.currentTarget.classList.contains('active-tab')) {
            event.currentTarget.style.backgroundColor = defaultColor; // Keep active tab yellow
            event.currentTarget.style.color = 'black'; // Reset text color
        } else {
            event.currentTarget.style.backgroundColor = 'transparent'; // Reset non-active tabs to transparent
            event.currentTarget.style.color = '#333'; // Reset text color
        }
    };

    // Attach event listeners to each navigation item
    navItems.forEach(item => {
        item.addEventListener('mouseover', handleMouseOver);
        item.addEventListener('mouseout', handleMouseOut);
    });
});
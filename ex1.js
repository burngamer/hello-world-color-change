$(function() {
    // 1. Define our color sequence
    const colors = ["black", "blue", "green"];
    let currentIndex = 0;

    // 2. Target the element using jQuery selector
    const $display = $('#textDisplay');

    // 3. Set an interval to run every 1000ms (1 second)
    setInterval(function() {
        // Increment index and use modulo to loop back to 0
        currentIndex = (currentIndex + 1) % colors.length;
        
        // Update the CSS color property
        $display.css('color', colors[currentIndex]);
    }, 1000);
});
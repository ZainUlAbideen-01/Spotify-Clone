let sidebar = false;
document.getElementById('hamburger').addEventListener('click', () => {
    if (!sidebar) {
        document.getElementsByClassName('left-cont')[0].style.left = `0%`;
        sidebar = true;
    }
    else {
        document.getElementsByClassName('left-cont')[0].style.left = `-100%`;
        sidebar = false;
    }
})

function showall() {
    artists.style.display = 'none';
    albms.style.flexWrap = 'wrap'
    button.innerText = 'Show less';
    albms.style.justifyContent = 'center';
}

function showless() {
    albms.style.flexWrap = 'nowrap'
    artists.style.display = 'block';
    button.innerText = 'Show all';
    albms.style.justifyContent = '';
}

const button = document.getElementsByClassName('showall')[0];
const artists = document.getElementsByClassName('header-pop-art')[0];
const albms = document.getElementsByClassName('albums')[1];
button.addEventListener("click", () => {
    if (button.innerText == 'Show all') {
        showall();
    }
    else {
        showless();
    }
})
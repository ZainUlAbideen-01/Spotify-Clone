function isOverflowing(element) {
    const overflow = element.scrollWidth > element.clientWidth;
    return overflow;
}

function show_buttons(element, str, of) {
    let buttons = document.getElementsByClassName(str);
    if (isOverflowing(of)) {
        for (const button of buttons) {
            button.style.opacity = 1;
        }
    }
}
function remove_buttons(element, str) {
    let buttons = document.getElementsByClassName(str);
    for (const button of buttons) {
        button.style.opacity = 0;
    }

}

let album_box = document.getElementById('one')
let artist_box = document.getElementById('two')
let ab = document.getElementById('ab')
let artb = document.getElementById('artb')

album_box.addEventListener("mouseenter", () => {
    show_buttons(album_box, 'movebtnalb', ab);
})
album_box.addEventListener("mouseleave", () => {
    remove_buttons(album_box, 'movebtnalb', ab);
})


artist_box.addEventListener("mouseenter", () => {
    show_buttons(artist_box, 'movebtnart', artb);
})
artist_box.addEventListener("mouseleave", () => {
    remove_buttons(artist_box, 'movebtnart', artb);
})

function moveLeft(element, box){
    element.addEventListener('click',()=>{
        box.scrollLeft -= 200;
    })
}
function moveRight(element, box){
    element.addEventListener('click',()=>{
        box.scrollLeft += 200;
    })
}

let topleft = document.getElementById('topleft');
let topright = document.getElementById('topright');
let bottomleft = document.getElementById('bottomleft');
let bottomright = document.getElementById('bottomright');

moveRight(topright, ab);
moveRight(bottomright, artb);
moveLeft(topleft, ab);
moveLeft(bottomleft, artb);

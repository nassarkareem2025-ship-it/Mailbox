// The No button jumps away whenever a mouse, finger or keyboard gets to it.
const yes = document.getElementById("yes");
const no = document.getElementById("no");

function runAway(event) {
    event.preventDefault();

    const gap = 16;
    const avoid = yes.getBoundingClientRect();
    const maxX = document.documentElement.clientWidth - no.offsetWidth - gap * 2;
    const maxY = window.innerHeight - no.offsetHeight - gap * 2;
    let x, y;

    const covers = (left, top, right, bottom) =>
        x < right + gap && x + no.offsetWidth > left - gap &&
        y < bottom + gap && y + no.offsetHeight > top - gap;

    // Pick a random spot that covers neither Yes nor the pointer.
    do {
        x = gap + Math.random() * maxX;
        y = gap + Math.random() * maxY;
    } while (covers(avoid.left, avoid.top, avoid.right, avoid.bottom) ||
        covers(event.clientX, event.clientY, event.clientX, event.clientY));

    // offsetLeft/Top ignore transforms, so this is measured from where No started.
    no.style.transform = `translate(${x - no.offsetLeft}px, ${y + window.scrollY - no.offsetTop}px)`;
}

yes.addEventListener("click", () => {
    document.querySelector(".anniversary").hidden = true;
    document.querySelector(".letter").hidden = false;
    window.scrollTo(0, 0);
    document.querySelector(".letter h2").focus();
});

for (const type of ["pointerenter", "pointerdown", "focus", "click"]) {
    no.addEventListener(type, runAway);
}

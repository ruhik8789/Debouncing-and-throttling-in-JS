// Example of debounced search input handling

let debouncedSearch = debounce(search, 500);

document.getElementById('search').addEventListener('keyup', (e) => {
    debouncedSearch(e.target.value);
});

function search(value) {
    document.getElementById('result').innerText = `Searching for: ${value}`;            
}

function debounce(fn, delay) {
    let timer;

    return function(...args) {
        clearTimeout(timer);
        timer = setTimeout(() => {
            fn.apply(this, args);
        }, delay);
    }
}





// Example of throttled scroll event handling
function throttle(fn, limit) {
    let inThrottle = false;

    return function (...args) {
        if (!inThrottle) {
            fn.apply(this, args);
            inThrottle = true;

            setTimeout(() => {
                inThrottle = false;
            }, limit);
        }
    };
}

function handleScroll() {
    document.getElementById("scrollStatus").innerText =
        "Scroll handled at: " + new Date().toLocaleTimeString();

    console.log("Scroll event handled");
}

const throttledScroll = throttle(handleScroll, 3000);

document
    .querySelector(".scroll-box")
    .addEventListener("scroll", throttledScroll);

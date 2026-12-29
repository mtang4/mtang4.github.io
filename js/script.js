const roles = ["software engineer.", "linguist.", "classical pianist.", "film enthusiast."];
let roleIndex = 0;
let charIndex = 0;
const typingSpeed = 75;
const erasingSpeed = 75;
const delayBetweenRoles = 2500;
const dynamicText = document.getElementById("dynamic-text");

function type() {
    if (charIndex < roles[roleIndex].length) {
        dynamicText.textContent += roles[roleIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingSpeed);
    } else {
        setTimeout(erase, delayBetweenRoles);
    }
}

function erase() {
    if (charIndex > 0) {
        dynamicText.textContent = roles[roleIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingSpeed);
    } else {
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(type, typingSpeed);
    }
}

document.addEventListener("DOMContentLoaded", function() {
    setTimeout(type, delayBetweenRoles);
});

// Slide text up line by line as it scrolls into view
const revealSelector = "h1, .label, .lead, .project-name, .project-desc, .project-year, .detail-list dt, .detail-list dd";
const lineDelay = 90;
const revealDuration = 1000;

// Wrap every word in two spans: a clipped box and the part that moves.
// Also splits after hyphens and dashes, where the browser may wrap a line.
// Records where each word sat, so the original line breaks can be kept.
function splitWords(node, tops) {
    const range = document.createRange();
    const texts = [];
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) texts.push(walker.currentNode);

    // Measure everything first, then change the page
    const measured = texts.map(text => {
        let offset = 0;
        return text.textContent.split(/(\s+)|(?<=[-—])/).filter(Boolean).map(part => {
            range.setStart(text, offset);
            offset += part.length;
            range.setEnd(text, offset);
            return { part, top: range.getBoundingClientRect().top };
        });
    });

    texts.forEach((text, i) => {
        text.replaceWith(...measured[i].map(({ part, top }) => {
            if (!part.trim()) return part;
            const box = document.createElement("span");
            const word = document.createElement("span");
            box.className = "reveal-word";
            word.textContent = part;
            box.append(word);
            tops.set(box, top);
            return box;
        }));
    });
}

function reveal(element) {
    const original = element.innerHTML;
    const tops = new Map();
    splitWords(element, tops);

    let line = 0;
    let lastTop = null;
    tops.forEach((top, box) => {
        if (lastTop !== null && top - lastTop > 8) {
            line++;
            box.before(document.createElement("br"));
        }
        lastTop = top;
        box.firstChild.style.transitionDelay = `${line * lineDelay}ms`;
    });

    element.classList.remove("reveal");
    element.classList.add("reveal-out");
    element.getBoundingClientRect(); // apply the start position before animating
    element.classList.replace("reveal-out", "reveal-in");

    // Put the plain text back once it has settled
    setTimeout(() => {
        element.innerHTML = original;
        element.classList.remove("reveal-in");
    }, line * lineDelay + revealDuration + 100);
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const targets = document.querySelectorAll(revealSelector);
    targets.forEach(target => target.classList.add("reveal"));

    const observer = new IntersectionObserver(entries => {
        entries.filter(entry => entry.isIntersecting).forEach(entry => {
            observer.unobserve(entry.target);
            reveal(entry.target);
        });
    }, { rootMargin: "0px 0px -8% 0px" });

    // Lines can only be measured once the font is in, but don't wait forever for it
    const fontTimeout = new Promise(resolve => setTimeout(resolve, 1500));
    Promise.race([document.fonts.ready, fontTimeout]).then(() => {
        targets.forEach(target => observer.observe(target));
    });

    window.addEventListener("beforeprint", () => {
        targets.forEach(target => target.classList.remove("reveal"));
    });
}

// Light/dark switch. Starts light; remembers the visitor's choice.
const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const themeColor = document.querySelector('meta[name="theme-color"]');

function setTheme(theme) {
    root.dataset.theme = theme;
    themeToggle.setAttribute("aria-pressed", theme === "dark");
    themeColor.content = getComputedStyle(root).getPropertyValue("--bg").trim();
}

setTheme(root.dataset.theme);

themeToggle.addEventListener("click", () => {
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    try {
        localStorage.setItem("theme", theme);
    } catch {
        // Storage is blocked: the choice lasts until the page is closed
    }

    // Cross-fade the whole page where the browser supports it
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !reduceMotion) {
        document.startViewTransition(() => setTheme(theme));
    } else {
        setTheme(theme);
    }
});

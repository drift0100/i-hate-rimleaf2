const reasons = [
    "His K/D ratio is higher than his actual social battery.",
    "He literally doesn't know what grass feels like.",
    "He hits 'EZ' in chat like it's a personality trait.",
    "Winning against him is a myth, like Bigfoot or a short line at In-N-Out.",
    "His setup probably glows brighter than his future.",
    "He treats casual matches like the Grand Finals.",
    "He probably has a macro just to type 'GGEZ' faster.",
    "Bro has memorized the frames for every move but forgot his own birthday."
];

const display = document.getElementById('reasonDisplay');
const btn = document.getElementById('hateBtn');

btn.addEventListener('click', () => {
    const randomReason = reasons[Math.floor(Math.random() * reasons.length)];
    
    // Add a little fade effect
    display.style.opacity = 0;
    
    setTimeout(() => {
        display.innerText = randomReason;
        display.style.opacity = 1;
    }, 150);
});
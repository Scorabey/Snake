document.addEventListener('mousemove', function(event) {
    const positionX = event.clientX;
    const positionY = event.clientY;

    document.querySelector('.coords').textContent = `X: ${positionX}, Y: ${positionY}`;
})

let currentX = 0
let currentY = 0
let targetMoveX = 0
let targetMoveY = 0
let speedFactor = 0.1

let segSnake = document.querySelectorAll(".seg-snake") 

let segmentSnake = []

segSnake.forEach(function(el) {
    segmentSnake.push({
        x: 0,
        y: 0,
        element: el
    })
})

document.addEventListener('mousemove', function(event){
    targetMoveX = event.clientX;
    targetMoveY = event.clientY;
})
function animate() {
    segmentSnake[0].x = currentX
    segmentSnake[0].y = currentY

    currentX += (targetMoveX - currentX) * speedFactor;
    currentY += (targetMoveY - currentY) * speedFactor;

    for(let i = 1; i < segmentSnake.length; i++) {
        let prev = segmentSnake[i - 1]
        let curr = segmentSnake[i]

        curr.x += (prev.x - curr.x) * speedFactor
        curr.y += (prev.y - curr.y) * speedFactor
    }
    
    segmentSnake.forEach(segment => {
        segment.element.style.left = Math.round(segment.x) + "px";
        segment.element.style.top = Math.round(segment.y) + "px";
    })

    requestAnimationFrame(animate)
}

animate()

const btn = document.getElementById("followBtn");
let targetX = window.innerHeight / 2, targetY = window.innerHeight / 2;
let x = targetX, y = targetY;

  // Mouse move par target update
   window.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
   })

  // Smooth follow (easing)
   function animate(){
    const ease = 0.15
   x += (targetX - x) * ease;
   y += (targetY - y) * ease;

   btn.style.top = y + 'px';
   btn.style.left = x + 'px';

   requestAnimationFrame(animate)
  }
  animate();

  // Example click action
  btn.addEventListener('click', () => alert('Clicked!'));
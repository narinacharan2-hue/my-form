(function () {
    var canvas = document.getElementById('fire-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var ARMS = 4, parts = [], t = 0, size;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        size = Math.max(canvas.width, canvas.height) * 0.65;
        if (reduced) draw();
    }

    for (var i = 0; i < 700; i++) {
        parts.push({
            d: Math.random(),
            arm: i % ARMS,
            spread: (Math.random() - 0.5) * 0.8,
            w: 0.6 + Math.random() * 2
        });
    }

    function draw() {
        var cx = canvas.width * 0.65, cy = canvas.height * 0.5;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (var i = 0; i < parts.length; i++) {
            var p = parts[i];
            var r = 35 + p.d * size;
            var a = p.arm * Math.PI * 2 / ARMS + p.spread + p.d * 5 - t;
            ctx.beginPath();
            ctx.strokeStyle = 'rgba(150, 205, 255, ' + (0.5 * (1 - p.d)).toFixed(3) + ')';
            ctx.lineWidth = p.w;
            ctx.arc(cx, cy, r, a, a + 0.18);
            ctx.stroke();
        }
    }

    function frame() {
        t += 0.004;
        for (var i = 0; i < parts.length; i++) {
            parts[i].d -= 0.0012;
            if (parts[i].d < 0) parts[i].d += 1;
        }
        draw();
        requestAnimationFrame(frame);
    }

    window.addEventListener('resize', resize);
    resize();
    if (!reduced) requestAnimationFrame(frame);
})();

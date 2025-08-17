window.GameLib = function() {
    // Private fields
    var width = 0;
    var height = 0;
    var canvas = undefined;
    var lastTime = 0;
    var now = 0;
    var animationRequested = false;

    // Private methods
    function getCurrentTime() {
        return performance.now() / 1000;
    }

    function calculateDeltaTime() {
        if (lastTime === 0) {
            return 0;
        }
        return now - lastTime;
    }

    // Public methods
    function requestAnimation() {
        requestAnimationFrame(updateScene);
        animationRequested = true;
    }

    function updateScene() {
        animationRequested = false;
        now = getCurrentTime();
        var deltaTime = calculateDeltaTime();
        self.logic.update(deltaTime);

        var context = canvas.getContext('2d');
        context.setTransform(1, 0, 0, 1, 0, 0); // Reset to identity matrix
        var pixelRatio = window.devicePixelRatio || 1;
        context.scale(pixelRatio, pixelRatio); // Apply scaling for device pixel ratio

        self.logic.drawScene(context);

        if (animationRequested) {
            lastTime = now;
        } else {
            lastTime = 0;
        }
    }

    function createCanvas(w, h) {
        width = w;
        height = h;
        var rootElement = document.getElementById('main-canvas');
        canvas = document.createElement('canvas');
        canvas.width = width * (window.devicePixelRatio || 1);
        canvas.height = height * (window.devicePixelRatio || 1);
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';
        rootElement.innerHTML = ''; // Clear root element
        rootElement.appendChild(canvas);
        canvas.addEventListener('click', click);
    }

    function click(event) {
        var coordinates = {
            x: event.offsetX,
            y: event.offsetY
        };
        self.logic.click(coordinates);
    }

    // Public interface
    var self = {
        logic: undefined,
        requestAnimation: requestAnimation,
        updateScene: updateScene,
        createCanvas: createCanvas,
        click: click
    };

    return self;
};


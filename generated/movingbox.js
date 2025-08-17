window.MovingBox = function() {
    // Private fields
    var x = 0;
    var y = 0;

    // Private methods
    function hasBoxFallen() {
        return y > Config.height;
    }

    // Public methods
    function restart() {
        x = Math.random() * (Config.width - Config.boxWidth);
        y = 0;
    }

    function update(deltaTime) {
        if (hasBoxFallen()) {
            restart();
        } else {
            y = y + Config.speed * deltaTime;
        }
        self.engine.requestAnimation();
    }

    function drawScene(context) {
        // Draw background
        context.fillStyle = 'white';
        context.fillRect(0, 0, Config.width, Config.height);

        // Draw box
        context.fillStyle = 'navy';
        context.fillRect(x, y, Config.boxWidth, Config.boxHeight);
    }

    function click(coordinates) {
        console.log(`Click at: ${coordinates.x}, ${coordinates.y}`);
        restart();
        self.engine.requestAnimation();
    }

    // Public interface
    var self = {
        engine: undefined,
        restart: restart,
        update: update,
        drawScene: drawScene,
        click: click
    };

    return self;
};


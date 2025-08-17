(function() {
    window.Config = {
        width: 300,
        height: 600,
        boxWidth: 50,
        boxHeight: 20,
        speed: 100
    };

    var logic = window.MovingBox();
    var engine = window.GameLib();
    engine.createCanvas(Config.width, Config.height);
    logic.engine = engine;
    engine.logic = logic;
    engine.updateScene();
})();
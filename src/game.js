const r = require("raylib");
const o = require("./rectangle");

const running = () => {
    return !r.WindowShouldClose();
};

const createWorld = () => {
    return {
        screen: {
            WIDTH: 800,
            HEIGHT: 700,
            TITLE: "Stack Game",
            FPS: 60,
        },
        state: {
            isGameOver: false,
            score: 0,
        },
        config: {
            height: 30,
            width: 200,
            velocity: 3,
            colorPallete: [
                r.GREEN,
                r.GRAY,
                r.PINK,
                r.PURPLE,
                r.MAGENTA,
                r.MAROON,
                r.DARKGREEN,
                r.ORANGE,
            ],
        },
    };
};

const setup = () => {
    const world = createWorld();
    const { WIDTH, HEIGHT, TITLE, FPS } = world.screen;
    const { height, width } = world.config;

    world.stack = [
        {
            rec: {
                x: WIDTH / 2 - width / 2,
                y: 600,
                width,
                height,
            },
            color: r.RED,
        },
    ];

    world.currentRec = {
        rec: {
            x: world.stack.at(-1).rec.x,
            y: world.stack.at(-1).rec.y - height,
            width: world.stack.at(-1).rec.width,
            height: height,
        },
        color: r.YELLOW,
    };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(WIDTH, HEIGHT, TITLE);
    r.SetTargetFPS(FPS);

    return world;
};

const update = (world) => {
    const { WIDTH } = world.screen;
    const { colorPallete: pallete } = world.config;

    if (world.state.isGameOver) return;

    if (world.currentRec.rec.width <= 0) {
        world.state.isGameOver = true;
        return;
    }

    if (r.IsKeyPressed(r.KEY_SPACE)) {
        world.stack = [...o.addToStack(world.stack, world.currentRec)];
        world.currentRec = o.newCurrentRec(world.stack, pallete);
    }

    o.updateRecs(world, WIDTH);
};

const draw = (world) => {
    const { stack, currentRec } = world;

    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    o.drawStackedRecs(stack);
    r.DrawRectangleRec(currentRec.rec, currentRec.color);

    if (world.state.isGameOver) {
        r.DrawText("GAME OVER", 150, 200, 80, r.BLACK);
    }

    r.EndDrawing();
};

const teardown = () => {
    r.CloseWindow();
};

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};

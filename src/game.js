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
            velocity: 4,
        },
    };
};

const setup = () => {
    const world = createWorld();
    const { WIDTH, HEIGHT, TITLE, FPS } = world.screen;
    const { height, width } = world.config;

    world.config.initialRec = {
        rec: {
            x: WIDTH / 2 - width / 2,
            y: HEIGHT - height,
            width,
            height,
        },
        color: r.RED,
    };

    world.stack = [{ ...world.config.initialRec }];
    const lastRec = world.stack.at(-1).rec;

    world.currentRec = {
        rec: {
            x: lastRec.x,
            y: lastRec.y - height,
            width: lastRec.width,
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

    if (world.state.isGameOver) return;

    if (world.currentRec.rec.width <= 0) {
        world.state.isGameOver = true;
        return;
    }

    if (r.IsKeyPressed(r.KEY_SPACE)) {
        o.placeRectangle(world);
        world.state.score++;
    }

    o.updateCurrentRec(world, WIDTH);
};

const drawGameInfo = (state) => {
    r.DrawText("Score : " + state.score, 630, 20, 30, r.RED);

    if (state.isGameOver) {
        r.DrawText("GAME OVER", 150, 200, 80, r.BLACK);
    }
};

const draw = (world) => {
    const { stack, currentRec, state } = world;

    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    o.drawStackedRecs(stack);
    r.DrawRectangleRec(currentRec.rec, currentRec.color);
    drawGameInfo(state);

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

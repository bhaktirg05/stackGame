const r = require("raylib");
const o = require("./rectangle");
const c = require("./clouds");
const { createWorld } = require("./world");

const running = () => {
    return !r.WindowShouldClose();
};

const setupWindow = ({ WIDTH, HEIGHT, TITLE, FPS }) => {
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(WIDTH, HEIGHT, TITLE);
    r.SetTargetFPS(FPS);
};

const setup = () => {
    const world = createWorld();

    setupWindow(world.screen);

    world.cloudsTex = c.getCloudTexture();
    world.clouds = c.getClouds(world.cloudsTex);

    return world;
};

const update = (world) => {
    const { state, topRec, camera, stack, screen } = world;

    if (state.isGameOver) return;

    if (topRec.rec.width <= 0) {
        state.isGameOver = true;
        return;
    }

    if (r.IsKeyPressed(r.KEY_SPACE)) {
        o.placeRectangle(world);
        state.score++;
    }

    if (stack.length > 5 && r.IsKeyPressed(r.KEY_SPACE)) {
        camera.target.y -= 10;
    }

    o.updateTopRec(world, screen.WIDTH);
};

const drawGameInfo = (state) => {
    r.DrawText("Score : " + state.score, 630, 20, 30, r.RED);

    if (state.isGameOver) {
        r.DrawText("GAME OVER", 150, 200, 80, r.BLACK);
    }
};

const draw = (world) => {
    const { stack, topRec, state, camera, screen, clouds } = world;

    r.BeginDrawing();
    r.ClearBackground(r.WHITE);
    r.BeginMode2D(camera);
    r.DrawRectangleGradientV(0, -1000, screen.WIDTH, 2000, r.SKYBLUE, r.WHITE);

    c.drawClouds(clouds);
    o.drawStackedRecs(stack);
    r.DrawRectangleRec(topRec.rec, topRec.color);

    r.EndMode2D();

    drawGameInfo(state);

    r.EndDrawing();
};

const teardown = (world) => {
    r.UnloadRenderTexture(world.cloudsTex[0]);
    r.UnloadRenderTexture(world.cloudsTex[1]);
    r.UnloadRenderTexture(world.cloudsTex[2]);
    r.CloseWindow();
};

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};

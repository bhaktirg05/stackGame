const r = require("raylib");
const { placeBlock, updateTopBlock, drawStackedBlocks } = require("./blocks");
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
    const { state, topBlock, camera, stack, screen } = world;
    const stackMinLimit = 5;

    if (state.isGameOver) return;

    if (topBlock.rec.width <= 0) {
        state.isGameOver = true;
        return;
    }

    if (r.IsKeyPressed(r.KEY_SPACE)) {
        placeBlock(world);
        state.score++;
    }

    if (stack.length > stackMinLimit && r.IsKeyPressed(r.KEY_SPACE)) {
        camera.target.y -= 20;
    }

    updateTopBlock(world, screen.WIDTH);
};

const drawGameInfo = (state) => {
    r.DrawText("Score : " + state.score, 630, 20, 30, r.RED);

    if (state.isGameOver) {
        r.DrawText("GAME OVER", 150, 200, 80, r.BLACK);
    }
};

const draw = (world) => {
    const { stack, topBlock, state, camera, clouds, bg } = world;

    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    r.BeginMode2D(camera);

    r.DrawRectangleGradientV(bg.x, bg.y, bg.width, bg.height, bg.c1, bg.c2);
    c.drawClouds(clouds);

    drawStackedBlocks(stack);
    r.DrawRectangleRec(topBlock.rec, topBlock.color);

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

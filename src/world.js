const r = require("raylib");

const createWorld = () => {
    const screen = {
        WIDTH: 800,
        HEIGHT: 700,
        TITLE: "Stack Game",
        FPS: 60,
    };
    const state = {
        isGameOver: false,
        score: 0,
    };
    const config = {
        height: 30,
        width: 200,
        velocity: 4,
    };
    const camera = {
        offset: { x: 400, y: 350 },
        target: { x: 400, y: 350 },
        rotation: 0,
        zoom: 1,
    };

    config.initialRec = {
        rec: {
            x: screen.WIDTH / 2 - config.width / 2,
            y: screen.HEIGHT - config.height,
            width: config.width,
            height: config.height,
        },
        color: r.RED,
    };

    const stack = [{ ...config.initialRec }];

    const lastRec = stack.at(-1).rec;
    const topRec = {
        rec: {
            x: lastRec.x,
            y: lastRec.y - config.height,
            width: lastRec.width,
            height: config.height,
        },
        color: r.YELLOW,
    };

    return { screen, state, config, camera, stack, topRec };
};

module.exports = { createWorld };

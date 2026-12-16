const r = require("raylib");
const { random } = require("./math");

const getNewBlock = (secondTop, { rec: topBlock, color }) => {
    const x = Math.max(secondTop.x, topBlock.x);
    const end = Math.min(
        secondTop.x + secondTop.width,
        topBlock.x + topBlock.width,
    );
    const newWidth = end - x;

    return {
        rec: {
            x,
            y: topBlock.y,
            width: newWidth,
            height: topBlock.height,
        },
        color,
    };
};

const drawStackedBlocks = (stack) => {
    stack.forEach(({ rec, color }) => {
        r.DrawRectangleRec(rec, color);
    });
};

const isOutOfBounds = (rect, WIDTH) =>
    rect.x <= 0 || rect.x + rect.width >= WIDTH;

const addToStack = (stack, topBlock) => {
    const newBlock = getNewBlock(stack.at(-1).rec, topBlock);
    stack.push(newBlock);

    return stack;
};

const newTopBlock = (stack) => {
    const rect = { ...stack.at(-1).rec };
    const color = {
        r: random(0, 256),
        g: random(0, 256),
        b: random(0, 256),
        a: 255,
    };
    rect.y = stack.at(-1).rec.y - rect.height;

    return { rec: rect, color };
};

const getVelocity = (topBlock, WIDTH, config) => {
    if (isOutOfBounds(topBlock.rec, WIDTH)) {
        config.velocity *= -1;
    }

    return config.velocity;
};

const updateTopBlock = ({ topBlock, config }, WIDTH) => {
    const velocity = getVelocity(topBlock, WIDTH, config);
    topBlock.rec.x += velocity;
};

const placeBlock = (world) => {
    world.stack = [...addToStack(world.stack, world.topBlock)];
    world.topBlock = newTopBlock(world.stack);
};

module.exports = {
    getNewBlock,
    isOutOfBounds,
    addToStack,
    drawStackedBlocks,
    updateTopBlock,
    placeBlock,
};

const r = require("raylib");
const { random } = require("./math");

const getNewRec = (rec1, { rec, color }) => {
    const x = Math.max(rec1.x, rec.x);
    const end = Math.min(rec1.x + rec1.width, rec.x + rec.width);
    const newWidth = end - x;

    return {
        rec: {
            x,
            y: rec.y,
            width: newWidth,
            height: rec.height,
        },
        color,
    };
};

const drawStackedRecs = (stack) => {
    stack.forEach(({ rec, color }) => {
        r.DrawRectangleRec(rec, color);
    });
};

const isOutOfBounds = (rect, WIDTH) => {
    return rect.x <= 0 || rect.x + rect.width >= WIDTH;
};

const addToStack = (stack, currentRec) => {
    const newRec = getNewRec(stack.at(-1).rec, currentRec);
    stack.push(newRec);

    return stack;
};

const newCurrentRec = (stack) => {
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

const getVelocity = (currentRec, WIDTH, config) => {
    if (isOutOfBounds(currentRec.rec, WIDTH)) {
        config.velocity *= -1;
    }

    return config.velocity;
};

const updateCurrentRec = ({ currentRec, config }, WIDTH) => {
    const velocity = getVelocity(currentRec, WIDTH, config);
    currentRec.rec.x += velocity;
};

const handleOverStack = (world) => {
    world.stack.shift();
    world.stack.forEach(({ rec }) => (rec.y += world.config.height));
    world.currentRec.rec.y = world.stack.at(-1).rec.y - world.config.height;
};

const placeRectangle = (world) => {
    world.stack = [...addToStack(world.stack, world.currentRec)];
    world.currentRec = newCurrentRec(world.stack);

    if (world.stack.length > 15) {
        handleOverStack(world);
    }
};

module.exports = {
    getNewRec,
    isOutOfBounds,
    addToStack,
    newCurrentRec,
    updateCurrentRec,
    drawStackedRecs,
    handleOverStack,
    placeRectangle,
};

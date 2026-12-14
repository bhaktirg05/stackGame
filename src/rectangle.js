const r = require("raylib");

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
    for (const { rec, color } of stack) {
        r.DrawRectangleRec(rec, color);
    }
};

const isOutOfBounds = (rect, WIDTH) => {
    return rect.x <= 0 || rect.x + rect.width >= WIDTH;
};

const addToStack = (stack, currentRec) => {
    const newRec = getNewRec(stack.at(-1).rec, currentRec);
    stack.push(newRec);

    return stack;
};

const newCurrentRec = (stack, pallete) => {
    const rect = { ...stack.at(-1).rec };
    const color = pallete[stack.length % pallete.length];
    rect.y = stack.at(-1).rec.y - rect.height;

    return { rec: rect, color };
};

const updateRecs = (world, WIDTH) => {
    if (isOutOfBounds(world.currentRec.rec, WIDTH)) {
        world.config.velocity *= -1;
    }

    world.currentRec.rec.x += world.config.velocity;
};

module.exports = {
    getNewRec,
    isOutOfBounds,
    addToStack,
    newCurrentRec,
    updateRecs,
    drawStackedRecs,
};

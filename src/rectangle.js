const r = require("raylib");

const getNewRec = (rec1, rec2) => {
    const x = Math.max(rec1.x, rec2.x);
    const end = Math.min(rec1.x + rec1.width, rec2.x + rec2.width);
    const newWidth = end - x;
    return {
        x,
        y: rec2.y,
        width: newWidth,
        height: rec2.height,
    };
};

const isOutOfBounds = (rect, WIDTH) => {
    return rect.x <= 0 || rect.x + rect.width >= WIDTH;
};

const addToStack = (stack, currentRec) => {
    const newRec = getNewRec(stack.at(-1).rec, currentRec.rec);
    stack.push({ rec: newRec, color: r.BLUE });
    return stack;
};

const newCurrentRec = (stack) => {
    const rect = { ...stack.at(-1).rec };
    rect.y = stack.at(-1).rec.y - stack.at(-1).rec.height;

    return rect;
};

module.exports = {
    getNewRec,
    isOutOfBounds,
    addToStack,
    newCurrentRec,
};

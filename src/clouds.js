const r = require("raylib");
const { random } = require("./math");

const getCloudTexture = () => {
    const cloud1 = r.LoadRenderTexture(200, 200);

    r.BeginTextureMode(cloud1);

    r.DrawCircle(30, 80, 30, r.WHITE);
    r.DrawCircle(80, 80, 30, r.WHITE);
    r.DrawCircle(120, 80, 30, r.WHITE);
    r.DrawCircle(80, 110, 40, r.WHITE);
    r.EndTextureMode();

    const cloud2 = r.LoadRenderTexture(200, 200);

    r.BeginTextureMode(cloud2);
    r.DrawCircle(40, 100, 30, r.WHITE);
    r.DrawCircle(80, 125, 40, r.WHITE);
    r.DrawCircle(125, 110, 35, r.WHITE);
    r.DrawCircle(160, 90, 25, r.WHITE);
    r.DrawRectangle(40, 70, 120, 35, r.WHITE);
    r.EndTextureMode();

    const cloud3 = r.LoadRenderTexture(200, 200);

    r.BeginTextureMode(cloud3);
    r.DrawCircle(45, 100, 25, r.WHITE);
    r.DrawCircle(80, 125, 35, r.WHITE);
    r.DrawCircle(125, 115, 30, r.WHITE);
    r.DrawCircle(160, 95, 25, r.WHITE);
    r.DrawRectangle(45, 70, 115, 30, r.WHITE);
    r.DrawCircle(150, 80, 25, r.WHITE);
    r.DrawCircle(110, 70, 25, r.WHITE);
    r.DrawCircle(70, 70, 25, r.WHITE);
    r.EndTextureMode();

    return [cloud1, cloud2, cloud3];
};

const getClouds = (textures) => {
    const clouds = [];
    for (let i = 0; i < 25; i++) {
        const cloud = {
            tex: textures[random(0, 2)],
            x: random(0, 800),
            y: random(-1000, 500),
            color: r.WHITE,
        };
        clouds.push(cloud);
    }

    return clouds;
};

const drawClouds = (clouds) => {
    for (let i = 0; i < clouds.length; i++) {
        r.DrawTexture(
            clouds[i]["tex"].texture,
            clouds[i].x,
            clouds[i].y,
            clouds[i].color,
        );
    }
};

module.exports = {
    getCloudTexture,
    getClouds,
    drawClouds,
};

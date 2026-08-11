const face = document.getElementById("face");
const faceVideo = document.getElementById("faceVideo");

// Какая эмоция сейчас отображается
let currentFace = "";

// Чтобы одно нажатие не срабатывало много раз
let previousButtons = [];

// --------------------
// Смена эмоции
// --------------------
function changeFace(file) {

    if (currentFace === file)
        return;

    currentFace = file;

    if (file.endsWith(".mp4")) {

        face.style.display = "none";

        faceVideo.style.display = "block";

        faceVideo.pause();

faceVideo.src = file;
faceVideo.currentTime = 0;

faceVideo.onloadedmetadata = () => {
    faceVideo.play().catch(err => {
        console.log(err);
    });
};
    } else {

        faceVideo.pause();
        faceVideo.style.display = "none";

        face.style.display = "block";
        face.src = file;
    }

}

// Стартовая эмоция
changeFace("animations/idle.gif");

// --------------------
// Проверка геймпада
// --------------------
function updateGamepad() {

    const gamepad = navigator.getGamepads()[0];

    if (gamepad) {

        gamepad.buttons.forEach((button, index) => {

            const wasPressed = previousButtons[index] || false;

            // Срабатывает только в момент нажатия
            if (button.pressed && !wasPressed) {

                switch (index) {

                    case 0: // A
                        if (currentFace === "animations/talk.mp4") {
                            changeFace("animations/idle.gif");
                        } else {
                            changeFace("animations/talk.mp4");
                        }
                        break;

                    case 1: // B
                        changeFace("animations/tenna_angry.gif");
                        break;

                    case 2: // X
                        changeFace("animations/tenna_sad.gif");
                        break;

                    case 3: // Y
                        changeFace("animations/tenna_blush.gif");
                        break;

                    case 4: // L
                        changeFace("animations/tenna_whisper.gif");
                        break;

                    case 5: // R
                        changeFace("animations/idle.gif");
                        break;

                }

            }

            previousButtons[index] = button.pressed;

        });

    }

    requestAnimationFrame(updateGamepad);

}

updateGamepad();
const shape = document.querySelector(".shape");
const btnCircle = document.querySelector("#btnCircle");
const btnSquare = document.querySelector("#btnSquare");
const btnRed = document.querySelector("#btnRed")
const btnYellow = document.querySelector("#btnYellow")
const btnGreen = document.querySelector("#btnGreen")
const btnBlue = document.querySelector("#btnBlue")
const btnClear = document.querySelector("#btnClear")

btnCircle.addEventListener("click", () => {
    shape.classList.remove("square");
    shape.classList.add("circle");
})

btnSquare.addEventListener("click", () => {
    shape.classList.remove("circle");
    shape.classList.add("square");
})

const colors = [
    {
        title: "Red",
        hex: "#E32636"
    },
    {
        title: "Yellow",
        hex: "#FDE910"
    },
    {
        title: "Green",
        hex: "#138808"
    },
    {
        title: "Blue",
        hex: "#1560BD"
    }
];

function setColor(color) {
    shape.style.background = color;
}

btnRed.addEventListener("click", () => {
    setColor(colors[0].hex);
})

btnYellow.addEventListener("click", () => {
    setColor(colors[1].hex);
})

btnGreen.addEventListener("click", () => {
    setColor(colors[2].hex);
})

btnBlue.addEventListener("click", () => {
    setColor(colors[3].hex);
})


function isShapeChosen() {
    return shape.classList.contains("circle") || shape.classList.contains("square");
}

btnRed.addEventListener("click", () => {
    if (!isShapeChosen()) {
        alert("First, choose a shape (circle or square)");
        return;
    }
    setColor(colors[0].hex);
});


btnYellow.addEventListener("click", () => {
    if (!isShapeChosen()) {
        alert("First, choose a shape (circle or square)");
        return;
    }
    setColor(colors[1].hex);
});

btnGreen.addEventListener("click", () => {
    if (!isShapeChosen()) {
        alert("First, choose a shape (circle or square)");
        return;
    }
    setColor(colors[2].hex);
});

btnBlue.addEventListener("click", () => {
    if (!isShapeChosen()) {
        alert("First, choose a shape (circle or square)");
        return;
    }
    setColor(colors[3].hex);
});

btnClear.addEventListener("click", () => {
    shape.classList.remove("circle");
    shape.classList.remove("square");
}
)


// function setButtonText() {
//     if (circle.classList.contains("square")) {
//         button.textContent = "Show circle"
//     } else {
//         button.textContent = "Show square"
//     }
// }

// setButtonText()

// button.addEventListener("click", function () {


//     circle.classList.toggle("square");

//     setButtonText()
// });



//     const hasClassHide = circle.classList.contains("hide");

//     if (hasClassHide) {
//         circle.classList.remove("hide");
//     } else { circle.classList.add("hide") }
// }
// )
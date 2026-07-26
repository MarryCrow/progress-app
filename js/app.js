import { Progress } from "./Progress.js";

const progressElement = document.querySelector("#progress");
const valueInput = document.querySelector("#value");
const animateInput = document.querySelector("#animate");
const hideInput = document.querySelector("#hide");
const controlsForm = document.querySelector(".controls");

if (!(progressElement instanceof HTMLElement)) {
    throw new Error("Не найден элемент #progress.");
}

if (!(valueInput instanceof HTMLInputElement)) {
    throw new Error("Не найден элемент #value.");
}

if (!(animateInput instanceof HTMLInputElement)) {
    throw new Error("Не найден элемент #animate.");
}

if (!(hideInput instanceof HTMLInputElement)) {
    throw new Error("Не найден элемент #hide.");
}

const progress = new Progress(progressElement, {
    value: valueInput.value
});

valueInput.addEventListener("input", () => {
    if (valueInput.value === "") {
        return;
    }

    progress.setValue(valueInput.value);
});

valueInput.addEventListener("change", () => {
    if (valueInput.value === "") {
        valueInput.value = String(progress.value);
        return;
    }

    progress.setValue(valueInput.value);

    valueInput.value = String(progress.value);
});

controlsForm?.addEventListener("submit", (event) => {
    event.preventDefault();
});

animateInput.addEventListener("change", () => {
    progress.setAnimated(animateInput.checked);
})

hideInput.addEventListener("change", () => {
    progress.setHidden(hideInput.checked);
})
export class Progress {
    constructor(element, options = {}) {
        if (!(element instanceof HTMLElement)) {
            throw new TypeError(
                "Переданный элемент должен быть HTMLElement."
            );
        }

        this.element = element;

        this.element.classList.add("progress");

        this.element.innerHTML = `
            <svg
                class="progress__svg"
                viewBox="0 0 120 120"
                role="img"
            >
                <circle
                  class="progress__track"
                  cx="60"
                  cy="60"
                  r="48"
                  pathLength="100"
                ></circle>
                
                <circle
                  class="progress__indicator"
                  cx="60"
                  cy="60"
                  r="48"
                  pathLength="100"
                ></circle>
            </svg>
        `;

        this.indicator = this.element.querySelector(
            ".progress__indicator"
        );

        this.value = 0;
        this.animated = false;
        this.hidden = false;

        this.setValue(options.value ?? 0);
        this.setAnimated(options.animated ?? false);
        this.setHidden(options.hidden ?? false);
    }

    setValue(value) {
        const numberValue = Number(value);

        if (!Number.isFinite(numberValue)) {
            return;
        }

        const normalizedValue = Math.min(
            100,
            Math.max(0, numberValue)
        );

        this.value = normalizedValue;

        this.indicator.style.strokeDashoffset =
            String(100 - normalizedValue);

        this.element.setAttribute(
            "aria-label",
            `Прогресс: ${normalizedValue}%`
        );
    }

    setAnimated(isAnimated) {
        this.animated = Boolean(isAnimated);

        this.element.classList.toggle(
            "progress--animated",
            this.animated
        );
    }

    setHidden(isHidden) {
        this.hidden = Boolean(isHidden);

        this.element.classList.toggle(
            "progress--hidden",
            this.hidden
        )
    }
}
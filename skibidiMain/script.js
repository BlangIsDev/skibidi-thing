const click = document.querySelector(".click");

if (click) {
    click.style.transition = "transform 0.1s ease";

    click.addEventListener("mousedown", () => {
        click.style.transform = "scale(1.2)";
    });

    click.addEventListener("mouseup", () => {
        click.style.transform = "scale(1)";
    });

    click.addEventListener("mouseleave", () => {
        click.style.transform = "scale(1)";
    });
}


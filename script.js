const clsEl = document.getElementById("cls")
const fhrEl = document.getElementById("fhr")
const klvEl = document.getElementById("klv")

function computeTemp(event) {

    const currentValue = +event.target.value

    switch (event.target.id) {
        case "cls":

            fhrEl.value = (currentValue + 273.32).toFixed(2);

            klvEl.value = (currentValue * 1.8 + 32).toFixed(2);

            break;
        case "fhr":

            clsEl.value = ((currentValue - 32) / 1.8).toFixed(2);

            klvEl.value = ((currentValue - 32) / 1.8 + 273.32).toFixed(2);

            break;
        case "klv":

            fhrEl.value = ((currentValue - 273.32) * 1.8 + 32).toFixed(2);

            clsEl.value = (currentValue - 273.32).toFixed(2);

            break;

        default:

            break;
    }

}




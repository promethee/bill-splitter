const el = {};
const elKeys = ["price", "tip", "parts"];

const getData = (price, tip, parts) => {
    const rawTipValue = price * (tip/100);
    const tipValue = Math.ceil(rawTipValue * 100) / 100;
    const priceWithTip = Math.round(price + tipValue);
    const rawPriceForEach = priceWithTip / parts;
    const priceForEach = Math.ceil(rawPriceForEach * 100) / 100;
    return { priceWithTip, priceForEach, tipValue };
}

const updateCalculation = () => {
    if (elKeys.some(key => el[key].value.length === 0 || isNaN(el[key].value))) {
        el.result.innerHTML = "???";
        return;
    }

    const price = parseFloat(el.price.value);
    const tip = parseFloat(el.tip.value);
    const parts = parseInt(el.parts.value);

    const { priceWithTip, priceForEach, tipValue } = getData(price, tip, parts);

    const tipText = tipValue === 0 ? "no tip" : `${tipValue}€ tip`;

    if (parts === 1) {
        el.result.innerHTML = `${priceWithTip}€ total, ${tipText} (rounded up)`;
    } else {
        el.result.innerHTML = `${priceForEach}€ each, ${tipText}, ${priceWithTip}€ total (rounded up)`;
    }
};

const start = () => {
    const result = JSON.stringify(getData(100, 20, 5));
    const expected = JSON.stringify({ priceWithTip: 120, priceForEach: 24, tipValue: 20 });
    console.assert(result === expected, "getDate(price, tip, parts) did not return the expected result")

    el.price = document.querySelector("#price");
    el.tip = document.querySelector("#tip");
    el.parts = document.querySelector("#parts");
    el.result = document.querySelector("#result");

    el.price.value = 100;
    el.tip.value = 5;
    el.parts.value = 1;

    ["price", "tip", "parts"].forEach(key => {
        el[key].addEventListener("input", updateCalculation);
    });
    updateCalculation()
};

document.addEventListener("DOMContentLoaded", start);

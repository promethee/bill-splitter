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

const updateCalculation = (ev) => {
    if (elKeys.some(key => el[key].value.length === 0 || isNaN(el[key].value))) {
        el.result.innerHTML = "???";
        return;
    }

    const price = parseFloat(el.price.value);
    const tip = parseFloat(el.tip.value);
    const parts = parseInt(el.parts.value);

    const { priceWithTip, priceForEach, tipValue } = getData(price, tip, parts);

    el.result.innerHTML = `${priceForEach}€ each, ${tipValue}€ tip, ${priceWithTip}€ total (rounded up)`;
};

const start = () => {
    const result = JSON.stringify(getData(100, 20, 5));
    const expected = JSON.stringify({ priceWithTip: 120, priceForEach: 24, tipValue: 20 });
    console.assert(result === expected, "getDate(price, tip, parts) did not return the expected result")

    el.result = document.querySelector("#result");

    ["price", "tip", "parts"].forEach(key => {
        el[key] = document.querySelector(`#${key}`);
        el[key].value = "";
        el[key].addEventListener("input", updateCalculation);
    });
};

document.addEventListener("DOMContentLoaded", start);

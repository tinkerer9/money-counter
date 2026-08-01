let money = 0;

function penny() {
    money += 0.01;
    moreMoney();
}

function nickel() {
    money += 0.05;
    moreMoney();
}

function dime() {
    money += 0.10;
    moreMoney();
}

function quarter() {
    money += 0.25;
    moreMoney();
}

function half() {
    money += 0.50;
    moreMoney();
}

function dollar() {
    money += 1;
    moreMoney();
}

function two() {
    money += 2;
    moreMoney();
}

function five() {
    money += 5;
    moreMoney();
}

function ten() {
    money += 10;
    moreMoney();
}

function twenty() {
    money += 20;
    moreMoney();
}

function fifty() {
    money += 50;
    moreMoney();
}

function hundred() {
    money += 100;
    moreMoney();
}

function customMoney() {
    const custom = document.getElementById("custom").value;
    money += parseInt(custom);
    moreMoney();
    document.getElementById("custom").value = "0";
}

function zeroMoney() {
    money = 0;
    moreMoney();
}

function moreMoney() {
    money = round(money);
    document.getElementById("money").innerHTML = "$" + money;
}

function round(num) {
    var m = Number((Math.abs(num) * 100).toPrecision(15));
    return Math.round(m) / 100 * Math.sign(num);
}

document.addEventListener('keyup', (event) => {
    const name = event.key;

    switch (name) {
        case "q":
            penny();
            break;
        case "w":
            nickel();
            break;
        case "e":
            dime();
            break;
        case "r":
            quarter();
            break;
        case "t":
            half();
            break;
        case "1":
            dollar();
            break;
        case "2":
            two();
            break;
        case "5":
            five();
            break;
        case "y":
            ten();
            break;
        case "u":
            twenty();
            break;
        case "i":
            fifty();
            break;
        case "o":
            hundred();
            break;
    }
});
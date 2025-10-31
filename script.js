const Name = document.getElementById("Name");
const Check = document.getElementById("Check");
const Message = document.getElementById("message");
const IName = document.getElementById('IName');

 
let result = '';
let money = 0;
let stoimost = 50;
let ZaOneClick = 1;
let a = false;
let b = false;
let c = false;


Check.addEventListener('click', () => {
    const IInput = Name.value.trim();
    

    if (IInput === '') {
        Message.textContent = 'Поле ввода пустое!';
        Message.style.color = 'red';
    } else {
        IName.textContent = IInput;
        make();
        n();
    }
});

function make() {
    const div = document.getElementById('myDiv');
    div.classList.remove('hidden');
    div.classList.add('visible');
}

function n() {
    const divV = document.getElementById('TheDiv');
    divV.classList.remove('hhh');
    divV.classList.add('vis');
}



function obn() {
    document.getElementById("result").textContent = result;
    document.getElementById("money").textContent = money;
    document.getElementById("ZaOneClick").textContent = ZaOneClick;
    document.getElementById("stoimost").textContent = stoimost;
    document.getElementById("im").src = im;
}


function Click() {
    money += ZaOneClick;
    result = "+" + ZaOneClick + " коин! Улучшение стоит " + stoimost;
    obn();
}

function upgrade() {
    if (money >= stoimost) {
        money -= stoimost;
        ZaOneClick += ZaOneClick;
        stoimost += stoimost;
        r = 'это стоит: ' + stoimost;
        result = 'Вы улучшили Капибару! Теперь за 1 клик вам будут давать ' + ZaOneClick + ' коинов. Улучшение стоит ' + stoimost + ' коинов';
        obn();
    } else {
        result = 'Вам не хватает коинов :(';
        obn();
    }
    
}

function sell1() {
    if (money >= 2000) {
        money -= 2000;
        alert("Вы купили корону!");
        a = true;
    }
    else {
        alert("Вам не хватает коинов!");
    }
}

function sell2() {
    if (money >= 500) {
        money -= 500;
        alert("Вы купили чипсы!");
    }
    else {
        alert("Вам не хватает коинов!");
    }
}

function sell3() {
    if (money >= 1500) {
        money -= 1500;
        alert("Вы купили машину!");
        b = true;
    }
    else {
        alert("Вам не хватает коинов!");
    }
}

function sell4() {
    if (money >= 500) {
        money -= 500;
        alert("Вы купили чипсы!");
    }
    else {
        alert("Вам не хватает коинов!");
    }

}

function sell5() {
    if (money >= 2000) {
        money -= 2000;
        alert("Вы купили ноутбук!");
        c = true;
    }
    else {
        alert("Вам не хватает коинов!");
    }
}

function sell6() {
    if (money >= 300) {
        money -= 300;
        alert("Вы купили книгу!");
    }
    else {
        alert("Вам не хватает коинов!");
    }
}

setInterval(() => {
    if (a) {
        money += 1;
        obn();
    }
    if (b) {
        money += 0.5;
        obn();
    }

    if (c) {
        money += 1;
        obn();
    }

}, 1000);
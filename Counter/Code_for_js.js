let count = 0;

let number = document.getElementById("number");

function add()
{
    count = count+100;

    number.innerText = count;
}

function minus()
{
    count--;

    number.innerText = count;
}

function reset()
{
    count = 0;

    number.innerText = count;
}
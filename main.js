const { chalk, readlineSync, fs } = require('./config.js');
const catalog = require('./catalog.js');
const order = require('./order.js');

console.log(chalk.bold("Добро пожаловать в строительный магазин!"));
console.log("Выберите свой регион:");
console.log("1 – Санкт-Петербург \n2 – Москва \n3 – Краснодар")


let city_choice = true;
let city_num = null;
let city = null;
while (city_choice)
{
    city_num = getValidNumber("Ваш город: ");
    switch (city_num)
    {
        case 1:
        {
            city = "Санкт-Петербург";
            city_choice=false;
            break;
        }
        case 2:
        {
            city = "Москва";
            city_choice=false;
            break;
        }
        case 3:
        {
            city = "Краснодар";
            city_choice=false;
            break;
        }
        default:
        {
            console.log(chalk.red("Вы ввели не правильный город, повторите ввод"));
        }
    }
}


catalog.materials_info(city, city_num)
let material_index = getValidNumber("Выберите материал, который вам необходим (0-если нет нужного товара): ");
if (material_index != 0)
{
    let cnt = getValidNumber("Введите количество товара, которое вам необходимо: ");
    let { name, cost, category} = catalog.save_info(material_index, cnt);
    console.log();
    console.log("Вы хотите оформить заказ?");
    let answer = readlineSync.question("y - да, n - нет\n");
    let rigth_answer = true;
    while (rigth_answer)
    {
        if (answer==='y')
        {
            order.take_order(name, cnt, cost);
            rigth_answer=false;
        }
        else if (answer==='n')
        {
            let {min_index, min_cost, min_item} = catalog.find_the_cheapest_option(material_index, category);
            console.log(chalk.green(`Может быть вам подойдет товар: ${min_item['Товар']} стоимостью: ${min_cost}?`));
            answer = readlineSync.question("y - да, n - нет\n");
            if (answer==='y')
            {
                cnt = getValidNumber("Введите количество товара, которое вам необходимо: ");
                name = min_item['Товар'];
                cost = min_cost * cnt;

                console.log(chalk.blue(`Товар: ${name}`));
                console.log(chalk.blue(`Количество: ${cnt}`));
                console.log(chalk.blue(`Стоимость: ${cost}`));
            }
            else
            {
                rigth_answer = false;
            }
        }
        else
        {
            console.log(chalk.red("Вы ввели некорректное значение, повторите ввод"));
            answer = readlineSync.question("y - да, n - нет\n");
        }
    }
}
else
{
    let {min_index, min_cost, min_item} = catalog.find_the_cheapest_option(-1, 'any');
    console.log(chalk.green(`Может быть вам подойдет товар: ${min_item['Товар']} стоимостью: ${min_cost}?`));
    answer = readlineSync.question("y - да, n - нет\n");
    if (answer==='y')
    {
        cnt = getValidNumber("Введите количество товара, которое вам необходимо: ");
        name = min_item['Товар'];
        cost = min_cost * cnt;

        console.log(chalk.blue(`Товар: ${name}`));
        console.log(chalk.blue(`Количество: ${cnt}`));
        console.log(chalk.blue(`Стоимость: ${cost}`));

        order.take_order(name, cnt, cost);
    }
}

console.log("Спасибо, что воспользовались нашим магазином!");
console.log("Хорошего дня)");

function getValidNumber(text) {
    let result = null;
    let isValid = false;

    while (!isValid) {
        let input = readlineSync.question(text);
        let num = Number(input);

        if (!isNaN(num) && input.trim() !== '') {
            result = num;
            isValid = true;
        } else {
            console.log(chalk.red('Введите число еще раз'));
        }
    }

    return result;
}
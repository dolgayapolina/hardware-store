const { chalk, readlineSync, fs } = require('./config.js');

function take_order(material, cnt, cost)
{
    console.log("ОФОРМЛЕНИЕ ЗАКАЗА");
    let name_of_customer = readlineSync.question("Имя: ");
    let surname_of_customer = readlineSync.question("Фамилия: ");
    let patronymic_of_customer = readlineSync.question("Отчество: ");
    let phone_number = readlineSync.question("Номер телефона: ");
    let delivery_address = readlineSync.question("Адрес доставки: ");
    let data_delivery = readlineSync.question("Дата доставки: ");
    let payment_method = readlineSync.question("Способ оплаты (1-наличные, 2-по карте): ");
    const order = {
        "Имя заказчика": name_of_customer,
        "Фамилия заказчика": surname_of_customer,
        "Отчество заказчика": patronymic_of_customer,
        "Номер телефона": phone_number,
        "Адрес доставки": delivery_address,
        "Дата доставки": data_delivery,
        "Способ оплаты": payment_method,
        "Товар": material,
        "Количество": cnt,
        "Стоимость": cost
    };
    const jsonString = JSON.stringify(order, null, 2);
    fs.writeFileSync(`${name_of_customer}_${surname_of_customer}.json`, jsonString, 'utf8');
    console.log('Файл сохранен!');
}


module.exports = {
    take_order: take_order
};
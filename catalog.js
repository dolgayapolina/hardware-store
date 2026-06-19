const { chalk, fs } = require('./config.js');

let tableData = {};

function materials_info(city, city_num)
{
    console.log(chalk.green(`Доступные материалы в ${city}`));

    try
    {
        const cityPriceKey = {
                1: 'СПБ',
                2: 'МСК',
                3: 'КРД'
            };
        const priceKey = cityPriceKey[city_num];


        const data = fs.readFileSync('materials.json', 'utf8');
        const materials = JSON.parse(data);

        tableData = {};
        materials.forEach((item, index) => {
            tableData[index + 1] = {
                'Товар': item.товар,
                'Категория': item.категория,
                'Цена': item.цены[priceKey]
                };
            });

        console.table(tableData);
    }
    catch (error)
    {
        console.log(chalk.red('Ошибка чтения файла:', error.message));
    }
}


function save_info(material_index, cnt)
{
    const item = tableData[material_index];

    let name = item['Товар'];
    let cost = cnt * item['Цена'];
    let category = item['Категория'];

    console.log(chalk.blue(`Товар: ${name}`));
    console.log(chalk.blue(`Количество: ${cnt}`));
    console.log(chalk.blue(`Стоимость: ${cost}`));
    return {name, cost, category}
}


function find_the_cheapest_option(material_index, category)
{
    let min_cost = 10**10;
    let min_index = 0;
    let min_item
    if (category !== 'any')
    {
        for (const key in tableData)
        {
            const item = tableData[key];
            if (item['Категория'] === category)
            {
                if (item['Цена'] < min_cost )
                {
                    min_cost = item['Цена'];
                    min_index = parseInt(key);
                    min_item = item;
                }
            }
        }
        if (min_index === material_index)
        {
            min_cost = min_cost * 0.95;
        }
    }
    else
    {
        for (const key in tableData)
        {
            const item = tableData[key];
            if (item['Цена'] < min_cost )
            {
                min_cost = item['Цена'];
                min_index = parseInt(key);
                min_item = item;
            }
        }
    }

    return {min_index, min_cost, min_item}
}

module.exports = {
    materials_info: materials_info,
    save_info: save_info,
    find_the_cheapest_option: find_the_cheapest_option
};
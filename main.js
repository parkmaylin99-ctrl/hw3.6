let series = [
{

    title: "Breaking Bad",

    year: 2008,

    genre: "Crime",

    rating: 9.5,

    seasons: 5,

    duration: 47, // средняя длительность серии в минутах

    finished: true,

    actors: ["Bryan Cranston", "Aaron Paul"],

    country: "USA"

 },
{

    title: "Dexter",

    year: 2006,

    genre: "triller",

    rating: 8.6,

    seasons: 8,

    duration: 55, 

    finished: true,

    actors: ["Michael C. Hall", "Jennifer Carpenter"],

    country: "USA"

 },
{

    title: "Sherlock",

    year: 2010,

    genre: "mystery",

    rating: 9.1,

    seasons: 4,

    duration: 90, 

    finished: true,

    actors: ["Benedict Cumberbatch", "Martin Freeman"],

    country: "UK"

 },
{

    title: "Stranger Things",

    year: 2016,

    genre: "Sci-Fi",

    rating: 8.7,

    seasons: 5,

    duration: 65, 

    finished: false,

    actors: ["Millie Bobby Brown", "Finn Wolfhard"],

    country: "USA"

 },
{

    title: "Game of Thrones",

    year: 2011,

    genre: "Fantasy",

    rating: 9.2,

    seasons: 8,

    duration: 57, 

    finished: true,

    actors: ["Emilia Clarke", "Kit Harington"],

    country: "USA"

 },
{

    title: "True Detective",

    year: 2014,

    genre: "Crime",

    rating: 8.9,

    seasons: 4,

    duration: 60, 

    finished: false,

    actors: ["Matthew McConaughey", "Woody Harrelson"],

    country: "USA"

 },
{

    title: "House M.D.",

    year: 2004,

    genre: "Medical Drama",

    rating: 8.7,

    seasons: 8,

    duration: 44, 

    finished: true,

    actors: ["Hugh Laurie", "Lisa Edelstein"],

    country: "USA"

 },
{

    title: "Money Heist",

    year: 2017,

    genre: "Crime",

    rating: 8.2,

    seasons: 5,

    duration: 50, 

    finished: true,

    actors: ["Úrsula Corberó", "Álvaro Morte"],

    country: "Spain"

 },
{

    title: "The Walking Dead",

    year: 2010,

    genre: "Horror",

    rating: 8.1,

    seasons: 11,

    duration: 45, 

    finished: true,

    actors: ["Andrew Lincoln", "Norman Reedus"],

    country: "USA"

 },
{

    title: "The Vampire Diaries",

    year: 2009,

    genre: "Drama",

    rating: 7.7,

    seasons: 8,

    duration: 43, 

    finished: true,

    actors: ["Nina Dobrev", "Ian Somerhalder"],

    country: "USA"

 },
 
]



//Вывести в консоль название и рейтинг каждого сериала в формате - "Breaking Bad — рейтинг: 9.5"
series.forEach(item => {
    console.log(`${item.title} — рейтинг: ${item.rating}`);
})

//Создать новый массив, где каждый элемент строка вида - "Breaking Bad (2008) — 5 сезонов" ( Должен вывести преобразованный новый массив )
console.log(series.map(item => {
    return (`${item.title} (${item.year}) — (${item.seasons} сезонов)`)
}));

//Получить только те сериалы, которые ещё не закончены (finished: false). ( Должно выводиться массив отфильтрованных сериалов )
console.log(series.filter(item => item.finished === true));

//Найти первый сериал которые состоит из более 5 сезонов ( Должно выводиться найденный сериал )
console.log(series.find(item => item.seasons > 5), [0]);

//Проверить, есть ли хотя бы один сериал с рейтингом выше 9. ( Должно выводиться true | false )
console.log(series.some(item => {
    return item.rating > 9
}));
 
//Проверить, все ли сериалы выпущены после 2000 года. ( Должно выводиться true | false )
console.log(series.every(item => item.year > 2000));

//Вычислить средний рейтинг всех сериалов. (Должно выводиться число )
console.log(series.reduce((sum, item) => sum + item.rating, 0) / series.length);
 
//Отсортировать сериалы по рейтингу - от большего к меньшему ( Должно выводиться отсортированный массив )
console.log(series.sort((a, b) => b.rating - a.rating));



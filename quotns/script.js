const quotes = [
    { 
        text: "The best way to get started is to quit talking and begin doing.", 
        author: "Walt Disney", 
        img: "https://upload.wikimedia.org/wikipedia/commons/d/df/Walt_Disney_1946.JPG" 
    },
    {
        text: "Dream is not the thing you see in sleep but is that thing that doesn't let you sleep.",
        author: "A.P.J. Abdul Kalam",
        img: "https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/authors/1478315958i/986042._UX200_CR0,50,200,200_.jpg",
    },
    { 
        text: "Don't let yesterday take up too much of today.", 
        author: "Will Rogers", 
        img: "https://upload.wikimedia.org/wikipedia/commons/b/b0/Will_Rogers_1936.jpg" 
    },
    { 
        text: "It's not whether you get knocked down, it's whether you get up.", 
        author: "Vince Lombardi", 
        img: "https://upload.wikimedia.org/wikipedia/commons/b/b4/Vince_Lombardi_cropped.jpg" 
    },
    { 
        text: "If you are working on something exciting, it will keep you motivated.", 
        author: "Steve Jobs", 
        img: "https://upload.wikimedia.org/wikipedia/commons/f/f5/Steve_Jobs_Headshot_2010-CROP2.jpg" 
    },
    { 
        text: "Success is not in what you have, but who you are.", 
        author: "Bo Bennett", 
        img: "https://upload.wikimedia.org/wikipedia/commons/c/c7/Bo_Bennett.jpg" 
    },
    {
        text: "suffering is the essence of success!!!",
        author: "A.P.J. Abdul Kalam",
        img: "https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/authors/1478315958i/986042._UX200_CR0,50,200,200_.jpg",
    },
    { 
        text: "Your time is limited, so don’t waste it living someone else’s life.", 
        author: "Steve Jobs", 
        img: "https://upload.wikimedia.org/wikipedia/commons/f/f5/Steve_Jobs_Headshot_2010-CROP2.jpg" 
    },
    {
        text: "Be who you are and say what you feel, because those who mind don't matter, and those who matter don't mind.",
        author: "Bernard M. Baruch",
        img: "https://images.gr-assets.com/authors/1331977133p5/5768330.jpg"
    },
    {
        text: "Dream is not that which you see while sleeping it is something that does not let you sleep.",
        author: "A.P.J. Abdul Kalam",
        img: "https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/authors/1478315958i/986042._UX200_CR0,50,200,200_.jpg",
    },
    {
        text: "Do not pray for an easy life, pray for the strength to endure a difficult one",
        author: "Bruce Lee",
        img: "https://www.azquotes.com/public/pictures/authors/c3/db/c3dbc9e9b52186b3a5c454696b1694fd/5a5c7dfa721fa_bruce_lee.jpg",
    },
    {
        text: "Knowledge earns you power, character earns you respect.",
        author: "Bruce Lee",
        img: "https://www.azquotes.com/public/pictures/authors/c3/db/c3dbc9e9b52186b3a5c454696b1694fd/5a5c7dfa721fa_bruce_lee.jpg",
    },
    {
        text:"Everyone wants to learn how to win, but no one wants to learn how to accept defeat.",
        author:"Bruce Lee",
        img:"https://www.azquotes.com/public/pictures/authors/c3/db/c3dbc9e9b52186b3a5c454696b1694fd/5a5c7dfa721fa_bruce_lee.jpg",
    },
    {
        text:"Every man today is the result of his thoughts yesterday.",
        author:"Bruce Lee",
        img:"https://www.azquotes.com/public/pictures/authors/c3/db/c3dbc9e9b52186b3a5c454696b1694fd/5a5c7dfa721fa_bruce_lee.jpg",
    },
    {
        text:"If you can't get a miracle, become one.",
        author:"Nick Vujicic ",
        img:"https://th.bing.com/th/id/OSK.24cb1c0e95b6732aae6ae1ecd7f4e95a?w=151&h=146&o=6&dpr=1.3&pid=SANGAM",
    },
     {
        text:"Don't put your life on hold so that you can dwell on the unfairness of past hurts",
        author:"Nick Vujicic ",
        img:"https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/authors/1351605879i/3395320._UX200_CR0,31,200,200_.jpg",
    },
     {
        text:"It's a lie to think you're not good enough. It's a lie to think you're not worth anything",
        author:"Nick Vujicic ",
        img:"https://th.bing.com/th/id/OSK.24cb1c0e95b6732aae6ae1ecd7f4e95a?w=151&h=146&o=6&dpr=1.3&pid=SANGAM",
    },
     {
        text:"Words are easy, like the wind; / faithful friends are hard to find.",
        author:"William Shakespeare, Passionate Pilgrim",
        img:"https://th.bing.com/th/id/OSK.HEROK4cmREayhyKmNFBmEOmn-ncw56VNToQsFZi2WfghCaU?w=472&h=280&c=13&rs=2&o=6&dpr=1.3&pid=SANGAM",
    },
     {
        text:"Fate chooses our relatives, we choose our friends.",
        author:"Jacques Delille",
        img:"https://i.pinimg.com/736x/98/32/a8/9832a81da30e3601c2b70042d68e2ff9.jpg",
    },
     {
        text:"We try to work on things which billions of people will use every day.",
        author:"Sundar Pichai's",
        img:"https://th.bing.com/th/id/OIP.a5cZYFmd9-uOXll7eMZqFgHaEK?w=80&h=80&c=7&rs=1&qlt=100&o=6&dpr=1.3&pid=AlgoBlock",
    },
     {
        text:"We aim high.",
        author:"Sundar Pichai's",
        img:"https://th.bing.com/th/id/OIP.a5cZYFmd9-uOXll7eMZqFgHaEK?w=80&h=80&c=7&rs=1&qlt=100&o=6&dpr=1.3&pid=AlgoBlock",
    },
      {
        text:"In life don’t react, always respond.",
        author:"Sundar Pichai's",
        img:"https://th.bing.com/th/id/OIP.a5cZYFmd9-uOXll7eMZqFgHaEK?w=80&h=80&c=7&rs=1&qlt=100&o=6&dpr=1.3&pid=AlgoBlock",
    },
      {
        text:"A person who is happy is not because everything is right in his life, he is happy because his attitude towards everything in his life is right.”",
        author:"Sundar Pichai's",
        img:"https://th.bing.com/th/id/OIP.a5cZYFmd9-uOXll7eMZqFgHaEK?w=80&h=80&c=7&rs=1&qlt=100&o=6&dpr=1.3&pid=AlgoBlock",
    },
];

const quoteElement = document.getElementById('quote');
const authorElement = document.getElementById('author');
const authorImg = document.getElementById('author-img');
const newQuoteButton = document.getElementById('new-quote');

function displayRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const quote = quotes[randomIndex];
    quoteElement.textContent = quote.text;
    authorElement.textContent = `- ${quote.author}`;
    authorImg.src = quote.img;
    authorImg.alt = quote.author;
}

newQuoteButton.addEventListener('click', displayRandomQuote);

// Show a random quote when app starts
displayRandomQuote();

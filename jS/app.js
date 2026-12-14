
//BASICS

console.log("vihuu says " + "hiii"[0])
console.log("Google".length)

let string = "hello world"
console.log(string[string.length-1])

let age = 17;
age = age + 1;
console.log(age);

let name = "kiki"
console.log(name);

const n = 100;
console.log(n);


let usd = 1200
let aud = usd * 1.5
console.log(aud);


//if-else

let hasit = false;

if (hasit == true) {
    console.log("show the video")
}
else {
    console.log(" do not show the video")
}


let age1 = 18;

if (age1 > 18) {
    console.log("Welcome to the club");
}
else if (age1 === 18) {
    console.log("Immature huh? no worries!!");
}
else {
    console.log(`padi da parama. you're ${age1}`);
}


let raining = true;
let s = raining ? "Umbrella" : "byeeee";
console.log(s);


//DRY- DON'T REPEAT YOURSELF


//while

let c = 1;

while (c <= 12) {
    console.log(c);
    c = c + 1;
}


//for

for (let i = 0; i <= 5; i++) {
    console.log(i)
}


//@example1

for (let i = 1; i <= 15; i++) {

    if (i % 5 === 0) {
        console.log(`${i} - ASAP Frontend`)
    }
    else if (i % 2 === 0) {
        console.log(`${i} - Frontend`)
    }
    else {
        console.log(`${i} - ASAP`)
    }
}


//@example2

let string1 = "Hello World";

for (let i = 0; i < string1.length; i++) {
    console.log(i + " " + string1[i]);
}



//function declaration

function def() {
    console.log("lalalalalalala")
    console.log("okokokokokokok")
}

//function call

def()


//function 2

function dumb(a, b) {
    console.log(a + b + " is the SUM :)");
}

dumb(2, 4)
dumb(4, 5)
dumb(45, 89)


//function 3

function user(name) {
    console.log("Greetings..!!" + name)
}

user("ARA")
user("SHAJI")
user("KEKMOMAKI")


//function 4 -- RETURN

function main() {
    console.log("HELLO MY NAME IS KIKI");
    return "Hula HOOOOOOP"
}

console.log(main())


//function 5

function world(country) {
    console.log("THE BEST COUNTRY IS :");
    return country
}

console.log(world("INDIA"))
console.log(world("USA"))
console.log(world("SOUTH KOREA"))


//function 5-- CONVERT USD TO AUD

function conversion(dollars) {

    let ausd = dollars * 1.5

    console.log("THE GIVEN DOLLAR :" + " " + dollars)
    console.log("AUSTRALIAN DOLLARS :" + " " + ausd)
}

conversion(1200)
conversion(900)
conversion(34)
conversion(69000)



//ARRAYS

let array = ["Apple", "Strawberry", "Mango"]
let array1 = [12, 34, 53, 7, 90, 2]

console.log("GIVEN ARRAY : " + array)
console.log("LAST ELEMENT : " + array[array.length-1])

console.log("GIVEN ELEMENTS:")

for (let i = 0; i < array.length; i++) {
    console.log(i + " " + array[i])
}

console.log("GIVEN ELEMENTS IN REVERSE:")

for (let i = array.length-1; i >= 0; i--) {
    console.log(array[i])
}

array.push("Blueberry")

console.log("GIVEN ARRAY : " + array)
console.log(array)



console.log(array1)

let filteredarray = array1.filter((element) => {

    console.log(element)

    if (element <= 15) {
        return true
    }

})

console.log(filteredarray)



console.log(array1)

let filteredarray1 = array1.filter((element) => element <= 15)

console.log(filteredarray1)


//@EXAMPLE--people above 18

let house1 = [12, 34, 78, 18]
let house2 = [34, 56, 32, 2.23]
let house3 = [98, 23, 17, 18]

let home1 = house1.filter((element) => element >= 18)
let home2 = house2.filter((element) => element >= 18)
let home3 = house3.filter((element) => element >= 18)

console.log(house1)
console.log(home1)

console.log(house2)
console.log(home2)

console.log(house3)
console.log(home3)



let array2 = [12, 4, 5, 7, 2]

let newarray = array2.map((element) => {

    console.log(element)
    return "Hello World"

})

console.log(newarray)

let newarray2 = array2.map((element) => "maja")

console.log(newarray2)


//@example -- usd to aud

let dollar = [1200, 34, 100, 2450, 780]
let audArray = []

for (let i = 0; i < dollar.length; i++) {
    audArray[i] = dollar[i] * 1.5
}

console.log("USD :")
console.log(dollar)

console.log("AUD :")
console.log(audArray)



let usDollars = [1200, 34, 100, 2450, 780]

let audDollars = usDollars.map((element) => element * 1.5)

console.log("AUD :")
console.log(audDollars)



//OBJECTS

let users = [{

    id: 101,
    email: "kiki27@gmail.com",
    name: "kiki",
    age: 19,
    lc: [1, 2, 3]

},

{
    id: 102,
    email: "musa1823@gmail.com",
    name: "musa",
    age: 20,
    lc: [4, 5, 6]
}

]

console.log(users[0].age)
console.log(users[1].name)
console.log(users[0].name[0])

console.log(users[0].lc.map((element) => element * 2))
console.log(users[1].lc.map((element) => element * 2))


let user1 = {

    id: 103,
    email: "shaji25@gmail.com",
    name: "Ayisha",
    age: 97,
    lc: [7, 8, 9]

}

users.push(user1)

console.log(users)


//DOM


//1st method

console.log(document.querySelector('#heading'))


//2nd method

console.log(document.getElementById('heading'))


//change content

document.querySelector('h1').innerHTML = "The Kiki"


//change CSS

document.querySelector('h1').style.backgroundColor = "crimson"
document.querySelector('h1').style.fontSize = "50px"


function ChangeButtonToGreen() {

    document.querySelector('#greenButton').style.backgroundColor = 'Green'

    console.log("Change button to Green")

}


function toggleSidebar() {

    document.querySelector('body').classList.toggle("open")

}


//BUTTON EVENTS

document.querySelector('#greenButton').addEventListener('click', ChangeButtonToGreen)

document.querySelector('#sidebarButton').addEventListener('click', toggleSidebar)

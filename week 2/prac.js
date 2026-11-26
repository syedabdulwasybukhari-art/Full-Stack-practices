// simple object practice
let obj = {
    name: "Abdulwasy",
    age: 20,
    city: "Islamabad",
    massage: () => {
        alert(`Hello, my name is ${obj.name}, I am ${obj.age} years old, and I live in ${obj.city}.`);
    }
};
pracfunction = () => {
    obj.massage();
    alert(typeof obj);
}
// understanding of string indexing and at() method
pracfunction2 = () => {
    "use strict";  
let name = `Abdulwasy`;
alert(name[0]);
alert(name.at(-1));
alert(name.length);
}
pracfunction3 = () => {
    "use strict";
    let str = "As sly as a fox, as strong as an ox";
let target = "as";
let pos = -1;
while ((pos = str.indexOf(target, pos + 1)) != -1) {
  alert( pos );
}
}
// string slicing and changing case
pracfunction4 = () => {
    "use strict";
    let str = prompt("Please enter a single world: ");
    alert(str.charAt(0).toUpperCase() + str.slice(1).toLowerCase());
}
// when we use "use strict" mode then is compalsory to declare variable with let, const or var otherwise it will give error
pracfunction5 = () => {
    "use strict";
    let str = prompt("Please enter a viagra or XXX: ");
    const checkSpam = () => {
        if(str === "viagra" || str === "XXX") {
            return alert("true");
        }
        else {
            return alert("false");
    }
    };
    checkSpam();
}
// practice for Array
pracfunction6 = () => {
    "use strict";
    // let arr = ["Abdulwasy", "Ali", "Ahmed"];
    // alert(arr);
    // arr.push("Hassan");
    // alert(arr);
    // arr.pop();
    // alert(arr);
    // alert(arr.length);
    // arr.pop();
    // alert(arr);
    // arr.push("Bukhari");
    // alert(arr);
    // arr.shift();
    // alert(arr);
    let style = ["jazz", "blues"];
    alert(style);
    style.push("rock-n-roll");
    alert(style);
    style[Math.floor((style.at(-1) + 1) / 2)] = "classics";
    alert(style);
    alert(style.shift());
    alert(style);
    style.unshift("Rap", "Reggae");
    alert(style);
}
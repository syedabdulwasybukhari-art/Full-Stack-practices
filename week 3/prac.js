let practicefunction = () => {
    let map = new Map(
        [
            ['name', 'Abdulwasy'],
            ['age', 20],
            ['country', 'Pakistan']
            
        ]
    );
    alert(map.get('name') + " " + map.get('age') + " " + map.get('country'));
};

let practicefunction2 = () => {
    let map = new Map();
    map.set('name', 'Abdulwasy');
    map.set('age', 20);
    map.set('country', 'Pakistan');
    map.set('city', 'Rawalpindi');
    map.has('country') ? alert("yes country are available") : alert("sorry country are not available");
    map.delete('city');
    map.get('city') ? alert("yes city are available") : alert("sorry city are not available"); 
    map.size > 0 ? alert("yes map are available") : alert("sorry map are not available");    
    alert(map.get('name') + " " + map.get('age') + " " + map.get('country'));
};

let practicefunction3 = () => {
    let Sum = (n) => {
        let sum = 0;
        if (n === 0) {
            return 0;
        } else {
            return sum = n + Sum(n - 1);
        }
    };
    alert(Sum(20));
};
let practicefunction4 = () => {
    try {
        let num = prompt("Enter a number");
        if (isNaN(num)) {
            throw new Error("This is not a number");
        }
    } catch (error) {
        alert(error.message);
    }
    // finally have run code block that will always run regardless of whether an error occurred or not. In this case, it will alert the user that they have entered a number, even if they entered something that was not a number.
    finally { 
        alert("you have entered a number");
    }
};
//1
var c = 38; parseFloat(document.getElementById("celsius_1").innerText);

var c1 = 24;
parseFloat(document.getElementById("celsius_2").innerText);

var c2 = -1;
parseFloat(document.getElementById("celsius_3").innerText);


function celsiustoFarenheit(c) {
    
    return (9*c /5) +32;
}
var returnFarenheit = celsiustoFarenheit(c)
function celsiusToFahrenheit(celsius) {
    return (9 * celsius / 5) + 32;
}

document.getElementById("fahr_1").innerText = celsiusToFahrenheit(c)

document.getElementById("fahr_2").innerText = celsiusToFahrenheit(c1)


document.getElementById("fahr_3").innerText = celsiusToFahrenheit(c2)



//2

var  groups= [ "John Hill" , "Mary Jane", "Gary Vee", "Paricia Mills", "Helen Hall", "Paul Green" ]; 

//groups.pop(["John Hill" ,"Mary Jane","Gary Vee"]);    
//console.log(groups);

document.getElementById("best_students").innerText = groups;
//groups.unshift(["Paul Green","Helen Hall","Paricia Mills"]);    
console.log(groups.slice(-3));

document.getElementById("best_students").innerText = groups.slice(-3);



//3


var course = { 
'title': "Learn to Code in Python 3", 'categories': ['programming', 'technology', 'python'], 
'5_stars_reviews': 420,
 '4_stars_reviews': 80, 
 '3_stars_reviews': 33, 
 '2_stars_reviews': 20, 
 '1_stars_reviews': 4
  } 
 
 
 console.log(course.title);
 
document.getElementById("course_title").innerHTML = course.title;
console.log(course.categories[0]);

document.getElementById("main_category").innerHTML = course.categories[0];

var star = 3;

function percentage(star) {

var percentResult =(3/5)*100;
return percentResult;

}

var percentResult = percentage(3)

console.log(percentResult);

document.getElementById("reviews_5_stars").innerText = percentResult + "%";

//4


var shoppingList = ["Milk", "Butter", "Juice", "Bread", "Beer", "Rice", "Potatoes", "Chocolate"]; 
    shoppingList.pop();
    console.log(shoppingList)
 
 shoppingList.unshift("chocolate");
 
 console.log(shoppingList)
 
 shoppingList.push("cheese","Egg");
 
 console.log(shoppingList)
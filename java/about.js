var photo = document.getElementById("photo");
var rate = document.getElementById("rate");
var views = document.getElementById("views");
var preptime = document.getElementById("preptime");
var CookTime = document.getElementById("CookTime");
var Servings = document.getElementById("Servings");
var mealname = document.getElementById("mealname");
var disc = document.getElementById("disc");
var Easy = document.getElementById("Easy");
var catog = document.getElementById("catog");
var one = document.getElementById("one");
var tow = document.getElementById("tow");
var three = document.getElementById("three");
var foure = document.getElementById("foure");
var five = document.getElementById("five");
var six = document.getElementById("six");
var seven = document.getElementById("seven");
var eight = document.getElementById("eight");
var nine = document.getElementById("nine");
var first = document.getElementById("first");
var second = document.getElementById("second");
var third = document.getElementById("third");
var fourth = document.getElementById("fourth");
var fifth = document.getElementById("fifth");
var Calories = document.getElementById("Calories");
var Protein = document.getElementById("Protein");
var Carbohydrates = document.getElementById("Carbohydrates");
var Fat = document.getElementById("Fat");
var Fiber = document.getElementById("Fiber");
var Sodium = document.getElementById("Sodium");
var stepone = document.getElementById("stepone");
var steptow = document.getElementById("steptow");
var stepthree = document.getElementById("stepthree");
var stepfive = document.getElementById("stepfive");
meals = [
    meal1 = {
    photo: "imgs/photo-1585032226651-759b368d7246.jpg",
    rate: "4.8",
    views: "(412 reviews)",
    preptime: "15 min",
    CookTime: "25 min",
    Servings: "4 people",
    mealname: "Creamy Chicken Pasta",
    disc: "Rich and creamy pasta with grilled chicken and parmesan cheese.",
    Easy: "Easy",
    catog: "Italian",
    one: "250g penne pasta",
    tow: "2 chicken breasts",
    three: "1 cup heavy cream",
    foure: "1/2 cup parmesan cheese",
    five: "2 cloves garlic",
    six: "2 tbsp butter",
    seven: "Salt and black pepper",
    eight: "Fresh parsley",
    nine: "Olive oil",
    first: "Boil pasta until al dente.",
    second: "Season and grill chicken until cooked through.",
    third: "Cook garlic in butter then add cream and parmesan.",
    fourth: "Mix pasta with sauce and sliced chicken.",
    fifth: "Garnish with parsley and serve hot.",
    Calories: "640 kcal",
    Protein: "38g",
    Carbohydrates: "48g",
    Fat: "32g",
    Fiber: "3g",
    Sodium: "620mg",
    stepone: "Don't overcook the pasta.",
    steptow: "Slice chicken after resting for 5 minutes.",
    stepthree: "Add parmesan gradually for a smooth sauce.",
    stepfive: "Serve immediately while hot."
},

{
    photo: "imgs/photo-1455619452474-d2be8b1e70cd.jpg",
    rate: "4.9",
    views: "(531 reviews)",
    preptime: "20 min",
    CookTime: "18 min",
    Servings: "2 people",
    mealname: "Grilled Steak",
    disc: "Juicy grilled beef steak served with roasted vegetables.",
    Easy: "Medium",
    catog: "American",
    one: "300g beef steak",
    tow: "1 tbsp olive oil",
    three: "Salt",
    foure: "Black pepper",
    five: "Rosemary",
    six: "2 potatoes",
    seven: "1 carrot",
    eight: "Butter",
    nine: "Garlic",
    first: "Season steak generously with salt and pepper.",
    second: "Heat grill pan until very hot.",
    third: "Cook steak to your preferred doneness.",
    fourth: "Rest steak for 5 minutes before slicing.",
    fifth: "Serve with roasted vegetables and butter.",
    Calories: "720 kcal",
    Protein: "52g",
    Carbohydrates: "24g",
    Fat: "42g",
    Fiber: "4g",
    Sodium: "540mg",
    stepone: "Never press the steak while grilling.",
    steptow: "Resting keeps the meat juicy.",
    stepthree: "Use fresh rosemary for better flavor.",
    stepfive: "Slice against the grain."
},

{
    photo: "imgs/photo-1574894709920-11b28e7367e3.jpg",
    rate: "4.7",
    views: "(368 reviews)",
    preptime: "15 min",
    CookTime: "20 min",
    Servings: "4 people",
    mealname: "Lemon Herb Salmon",
    disc: "Tender salmon baked with fresh herbs and lemon slices.",
    Easy: "Easy",
    catog: "Seafood",
    one: "4 salmon fillets",
    tow: "1 lemon",
    three: "2 tbsp olive oil",
    foure: "Fresh dill",
    five: "Fresh parsley",
    six: "Salt",
    seven: "Black pepper",
    eight: "2 garlic cloves",
    nine: "Butter",
    first: "Season salmon with herbs, salt and pepper.",
    second: "Top each fillet with lemon slices.",
    third: "Bake until salmon flakes easily.",
    fourth: "Brush with melted butter.",
    fifth: "Serve with steamed vegetables.",
    Calories: "480 kcal",
    Protein: "40g",
    Carbohydrates: "6g",
    Fat: "28g",
    Fiber: "1g",
    Sodium: "430mg",
    stepone: "Don't overcook the salmon.",
    steptow: "Fresh herbs give the best flavor.",
    stepthree: "Use unsalted butter.",
    stepfive: "Serve with rice or mashed potatoes."
},
{
    photo: "imgs/photo-1568901346375-23c9450c58cd.jpg",
    rate: "4.9",
    views: "(487 reviews)",
    preptime: "10 min",
    CookTime: "15 min",
    Servings: "2 people",
    mealname: "Classic Cheeseburger",
    disc: "Juicy beef burger with melted cheddar cheese and fresh vegetables.",
    Easy: "Easy",
    catog: "Fast Food",
    one: "2 burger buns",
    tow: "2 beef patties",
    three: "2 cheddar cheese slices",
    foure: "Lettuce",
    five: "Tomato slices",
    six: "Onion rings",
    seven: "Pickles",
    eight: "Ketchup",
    nine: "Mayonnaise",
    first: "Season and grill the beef patties.",
    second: "Toast the burger buns lightly.",
    third: "Place cheese over patties until melted.",
    fourth: "Assemble burger with vegetables and sauces.",
    fifth: "Serve with crispy fries.",
    Calories: "690 kcal",
    Protein: "36g",
    Carbohydrates: "42g",
    Fat: "39g",
    Fiber: "3g",
    Sodium: "760mg",
    stepone: "Avoid pressing the burger while grilling.",
    steptow: "Toast the buns for extra flavor.",
    stepthree: "Use fresh cheddar cheese.",
    stepfive: "Serve immediately."
},

{
    photo: "imgs/photo-1603133872878-684f208fb84b.jpg",
    rate: "4.6",
    views: "(295 reviews)",
    preptime: "15 min",
    CookTime: "30 min",
    Servings: "4 people",
    mealname: "Chicken Fried Rice",
    disc: "Flavorful fried rice with chicken, vegetables and soy sauce.",
    Easy: "Easy",
    catog: "Asian",
    one: "2 cups cooked rice",
    tow: "200g chicken breast",
    three: "2 eggs",
    foure: "1 carrot",
    five: "Green peas",
    six: "Soy sauce",
    seven: "Spring onions",
    eight: "Garlic",
    nine: "Sesame oil",
    first: "Cook chicken until golden.",
    second: "Scramble the eggs and set aside.",
    third: "Stir-fry vegetables with garlic.",
    fourth: "Add rice, chicken, eggs and soy sauce.",
    fifth: "Garnish with spring onions.",
    Calories: "560 kcal",
    Protein: "34g",
    Carbohydrates: "51g",
    Fat: "18g",
    Fiber: "4g",
    Sodium: "690mg",
    stepone: "Cold rice works best.",
    steptow: "Cook on high heat.",
    stepthree: "Don't overuse soy sauce.",
    stepfive: "Serve hot."
},

{
    photo: "imgs/photo-1574071318508-1cdbab80d002.jpg",
    rate: "4.8",
    views: "(453 reviews)",
    preptime: "20 min",
    CookTime: "35 min",
    Servings: "4 people",
    mealname: "Margherita Pizza",
    disc: "Classic Italian pizza with mozzarella cheese and fresh basil.",
    Easy: "Medium",
    catog: "Italian",
    one: "Pizza dough",
    tow: "Tomato sauce",
    three: "Fresh mozzarella",
    foure: "Fresh basil",
    five: "Olive oil",
    six: "Salt",
    seven: "Black pepper",
    eight: "Parmesan cheese",
    nine: "Oregano",
    first: "Spread tomato sauce over the dough.",
    second: "Add mozzarella slices evenly.",
    third: "Bake until crust is golden.",
    fourth: "Top with basil leaves and parmesan.",
    fifth: "Slice and serve hot.",
    Calories: "610 kcal",
    Protein: "24g",
    Carbohydrates: "66g",
    Fat: "26g",
    Fiber: "4g",
    Sodium: "720mg",
    stepone: "Preheat the oven well.",
    steptow: "Use fresh mozzarella.",
    stepthree: "Don't overload with toppings.",
    stepfive: "Drizzle olive oil before serving."
},
{
    photo: "imgs/photo-1546793665-c74683f339c1.jpg",
    rate: "4.7",
    views: "(389 reviews)",
    preptime: "15 min",
    CookTime: "30 min",
    Servings: "4 people",
    mealname: "Chicken Caesar Salad",
    disc: "Fresh romaine lettuce with grilled chicken, parmesan and creamy Caesar dressing.",
    Easy: "Easy",
    catog: "Salad",
    one: "2 chicken breasts",
    tow: "1 romaine lettuce",
    three: "1/2 cup parmesan cheese",
    foure: "Croutons",
    five: "Caesar dressing",
    six: "Olive oil",
    seven: "Salt",
    eight: "Black pepper",
    nine: "Lemon juice",
    first: "Grill the seasoned chicken.",
    second: "Chop the lettuce into bite-sized pieces.",
    third: "Mix lettuce with dressing and parmesan.",
    fourth: "Slice chicken and place on top.",
    fifth: "Add croutons and serve immediately.",
    Calories: "430 kcal",
    Protein: "37g",
    Carbohydrates: "16g",
    Fat: "24g",
    Fiber: "3g",
    Sodium: "610mg",
    stepone: "Use chilled lettuce.",
    steptow: "Grill chicken until juicy.",
    stepthree: "Don't overdress the salad.",
    stepfive: "Add croutons before serving."
},

{
    photo: "imgs/photo-1546069901-eacef0df6022.jpg",
    rate: "4.8",
    views: "(516 reviews)",
    preptime: "20 min",
    CookTime: "35 min",
    Servings: "5 people",
    mealname: "Butter Chicken",
    disc: "Creamy Indian butter chicken cooked with aromatic spices and tomato sauce.",
    Easy: "Medium",
    catog: "Indian",
    one: "500g chicken",
    tow: "1 cup tomato puree",
    three: "1 cup heavy cream",
    foure: "Butter",
    five: "Garam masala",
    six: "Garlic",
    seven: "Ginger",
    eight: "Salt",
    nine: "Fresh coriander",
    first: "Cook chicken until lightly browned.",
    second: "Prepare the tomato butter sauce.",
    third: "Add cream and spices.",
    fourth: "Mix chicken with the sauce.",
    fifth: "Serve with rice or naan bread.",
    Calories: "670 kcal",
    Protein: "42g",
    Carbohydrates: "18g",
    Fat: "45g",
    Fiber: "2g",
    Sodium: "680mg",
    stepone: "Marinate chicken for better flavor.",
    steptow: "Cook sauce on low heat.",
    stepthree: "Stir cream slowly.",
    stepfive: "Garnish with coriander."
},

{
    photo: "imgs/photo-1633504581786-316c8002b1b9.jpg",
    rate: "4.9",
    views: "(602 reviews)",
    preptime: "10 min",
    CookTime: "12 min",
    Servings: "2 people",
    mealname: "Shrimp Tacos",
    disc: "Soft tortillas filled with spicy shrimp, cabbage and creamy lime sauce.",
    Easy: "Easy",
    catog: "Mexican",
    one: "250g shrimp",
    tow: "4 tortillas",
    three: "Shredded cabbage",
    foure: "Lime",
    five: "Mayonnaise",
    six: "Chili powder",
    seven: "Garlic powder",
    eight: "Fresh cilantro",
    nine: "Salt",
    first: "Season and cook the shrimp.",
    second: "Warm the tortillas.",
    third: "Prepare the lime sauce.",
    fourth: "Fill tortillas with shrimp and cabbage.",
    fifth: "Top with sauce and cilantro.",
    Calories: "510 kcal",
    Protein: "31g",
    Carbohydrates: "35g",
    Fat: "22g",
    Fiber: "4g",
    Sodium: "590mg",
    stepone: "Don't overcook the shrimp.",
    steptow: "Warm tortillas before serving.",
    stepthree: "Use fresh lime juice.",
    stepfive: "Serve immediately."
},
{
    photo: "imgs/OIP (1).webp",
    rate: "5.0",
    views: "(1,247 reviews)",
    preptime: "25 min",
    CookTime: "1 hr",
    Servings: "6 people",
    mealname: "Egyptian Koshari",
    disc: "A traditional Egyptian dish made with rice, pasta, lentils, chickpeas, crispy onions, and spicy tomato sauce.",
    Easy: "Medium",
    catog: "Egyptian",
    one: "1 cup rice",
    tow: "1 cup brown lentils",
    three: "200g macaroni",
    foure: "1 cup chickpeas",
    five: "3 onions",
    six: "2 cups tomato sauce",
    seven: "3 garlic cloves",
    eight: "2 tbsp vinegar",
    nine: "Cumin, salt, pepper & chili",
    first: "Cook the rice and lentils separately until tender.",
    second: "Boil the macaroni according to the package instructions.",
    third: "Fry sliced onions until golden and crispy.",
    fourth: "Prepare the garlic tomato sauce with vinegar and spices.",
    fifth: "Layer rice, pasta, lentils, chickpeas, sauce, and top with crispy onions.",
    Calories: "690 kcal",
    Protein: "21g",
    Carbohydrates: "108g",
    Fat: "18g",
    Fiber: "15g",
    Sodium: "760mg",
    stepone: "Cook lentils until just tender, not mushy.",
    steptow: "Fry onions slowly for extra crispiness.",
    stepthree: "Add chili sauce if you like it spicy.",
    stepfive: "Serve immediately while the onions are still crispy."
},
{
    photo: "imgs/OIP (3).webp",
    rate: "4.9",
    views: "(894 reviews)",
    preptime: "20 min",
    CookTime: "40 min",
    Servings: "4 people",
    mealname: "Chicken Biryani",
    disc: "Fragrant Indian basmati rice cooked with marinated chicken and aromatic spices.",
    Easy: "Medium",
    catog: "Indian",
    one: "500g chicken",
    tow: "2 cups basmati rice",
    three: "1 onion",
    foure: "2 tomatoes",
    five: "Yogurt",
    six: "Biryani spices",
    seven: "Fresh coriander",
    eight: "Mint leaves",
    nine: "Ghee",
    first: "Marinate the chicken with yogurt and spices.",
    second: "Cook basmati rice until half done.",
    third: "Cook the chicken until tender.",
    fourth: "Layer rice over chicken and steam together.",
    fifth: "Garnish with coriander and mint before serving.",
    Calories: "730 kcal",
    Protein: "42g",
    Carbohydrates: "68g",
    Fat: "30g",
    Fiber: "5g",
    Sodium: "690mg",
    stepone: "Use aged basmati rice for best results.",
    steptow: "Do not overcook the rice.",
    stepthree: "Steam on low heat.",
    stepfive: "Serve with raita."
},

{
    photo: "imgs/download.webp",
    rate: "4.8",
    views: "(653 reviews)",
    preptime: "15 min",
    CookTime: "35 min",
    Servings: "4 people",
    mealname: "Chicken Tikka Masala",
    disc: "Tender grilled chicken pieces served in a rich and creamy tomato curry.",
    Easy: "Medium",
    catog: "Indian",
    one: "500g chicken breast",
    tow: "1 cup yogurt",
    three: "Tomato puree",
    foure: "Heavy cream",
    five: "Garam masala",
    six: "Garlic",
    seven: "Ginger",
    eight: "Butter",
    nine: "Fresh cilantro",
    first: "Marinate the chicken in yogurt and spices.",
    second: "Grill the chicken until lightly charred.",
    third: "Prepare the creamy tomato sauce.",
    fourth: "Add chicken to the sauce and simmer.",
    fifth: "Serve with naan or basmati rice.",
    Calories: "650 kcal",
    Protein: "40g",
    Carbohydrates: "20g",
    Fat: "42g",
    Fiber: "3g",
    Sodium: "710mg",
    stepone: "Marinate overnight if possible.",
    steptow: "Don't boil the cream.",
    stepthree: "Use fresh spices.",
    stepfive: "Garnish with cilantro."
},

{
    photo: "imgs/OIP (2).webp",
    rate: "4.9",
    views: "(1,083 reviews)",
    preptime: "30 min",
    CookTime: "15 min",
    Servings: "2 people",
    mealname: "Salmon Sushi",
    disc: "Fresh sushi rolls filled with salmon, avocado and cucumber served with soy sauce.",
    Easy: "Hard",
    catog: "Japanese",
    one: "2 sushi rice cups",
    tow: "200g fresh salmon",
    three: "4 nori sheets",
    foure: "1 avocado",
    five: "1 cucumber",
    six: "Rice vinegar",
    seven: "Soy sauce",
    eight: "Wasabi",
    nine: "Pickled ginger",
    first: "Cook and season the sushi rice.",
    second: "Slice the salmon and vegetables.",
    third: "Spread rice over the nori sheet.",
    fourth: "Roll tightly with the filling inside.",
    fifth: "Slice and serve with soy sauce, wasabi and ginger.",
    Calories: "520 kcal",
    Protein: "30g",
    Carbohydrates: "48g",
    Fat: "22g",
    Fiber: "4g",
    Sodium: "840mg",
    stepone: "Use sushi-grade salmon only.",
    steptow: "Wet the knife before slicing.",
    stepthree: "Don't overfill the rolls.",
    stepfive: "Serve immediately for best taste."
},
]
function getRandomMeal() {
    var randomIndex = Math.floor(Math.random() * meals.length);
    return meals[randomIndex];
}

var meal = getRandomMeal()

function displaymeal(meal) {
     getRandomMeal()
     var meal = getRandomMeal()
    photo.src = meal.photo;
rate.textContent = meal.rate;
views.textContent = meal.views;
preptime.textContent = meal.preptime;
CookTime.textContent = meal.CookTime;
Servings.textContent = meal.Servings;
mealname.textContent = meal.mealname;
disc.textContent = meal.disc;
Easy.textContent = meal.Easy;
catog.textContent = meal.catog;
one.innerHTML = `<i class="fa-solid fa-1"></i> ${meal.one}`;
tow.innerHTML = `<i class="fa-solid fa-2" ></i> ${meal.tow}`;
three.innerHTML = `<i class="fa-solid fa-3"></i> ${meal.three}`;
foure.innerHTML = `<i class="fa-solid fa-4"></i> ${meal.foure}`;
five.innerHTML = `<i class="fa-solid fa-5"></i> ${meal.five}`;
six.innerHTML = `<i class="fa-solid fa-6"></i> ${meal.six}`;
seven.innerHTML = `<i class="fa-solid fa-7"></i> ${meal.seven}`
eight.innerHTML = `<i class="fa-solid fa-8"></i> ${meal.eight}`
nine.innerHTML = `<i class="fa-solid fa-9"></i> ${meal.nine}`
first.innerHTML = `<div class="d-flex gap-3"><i class="fa-solid fa-1"></i><div>${meal.first}</div></div>`;
second.innerHTML = `<div class="d-flex gap-3"><i class="fa-solid fa-2"></i><div class="pt-2">${meal.second}</div></div>`;
third.innerHTML = `<div class="d-flex gap-3"><i class="fa-solid fa-3"></i><div class="pt-2">${meal.third}</div></div>`;
fourth.innerHTML = `<div class="d-flex gap-3"><i class="fa-solid fa-4"></i><div class="pt-2">${meal.fourth}</div></div>`;
fifth.innerHTML = `<div class="d-flex gap-3"><i class="fa-solid fa-5"></i><div class="pt-2">${meal.fifth}</div></div>`;
Calories.textContent = meal.Calories;
Protein.textContent = meal.Protein;
Carbohydrates.textContent = meal.Carbohydrates;
Fat.textContent = meal.Fat;
Fiber.textContent = meal.Fiber;
Sodium.textContent = meal.Sodium;
stepone.textContent = meal.stepone;
steptow.textContent = meal.steptow;
stepthree.textContent = meal.stepthree;
stepfive.textContent = meal.stepfive;
}
displaymeal(getRandomMeal());
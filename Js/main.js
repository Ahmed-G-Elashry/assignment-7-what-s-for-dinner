var allRecipes = [
  {
    id: 1,
    name: "Pad Thai",
    description: "Popular Thai stir-fried noodles with shrimp and peanuts",
    category: "Asian",
    difficulty: "Intermediate",
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=900",
    rate: 4.8,
    reviews: 445,
    perTime: 20,
    cookTime: 15,
    servings: 2,

    ingredients: [
      "200g rice noodles",
      "200g shrimp, peeled",
      "2 eggs",
      "3 tablespoons tamarind paste",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Bean sprouts",
      "Crushed peanuts",
      "Lime wedges and cilantro",
    ],

    instructions: [
      "Soak rice noodles in warm water for 30 minutes. Drain and set aside.",
      "Mix tamarind paste, fish sauce, and palm sugar to make the sauce.",
      "Heat wok over high heat. Scramble eggs and set aside.",
      "Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes.",
      "Add eggs and scramble them.",
      "Add scrambled eggs and bean sprouts. Toss everything together.",
      "Serve topped with crushed peanuts, lime wedges, and cilantro.",
    ],

    nutrition: {
      calories: 540,
      protein: "32g",
      carbohydrates: "62g",
      fat: "16g",
      fiber: "4g",
      sodium: "1120mg",
    },

    chefTips: [
      "Don't oversoak noodles or they'll be mushy.",
      "Cook on high heat for authentic wok flavor.",
      "Balance sweet, sour, and salty flavors.",
      "Prepare all ingredients before starting to cook.",
    ],
  },

  {
    id: 2,
    name: "Creamy Garlic Pasta",
    description:
      "Delicious creamy pasta with garlic, parmesan cheese, and fresh herbs",
    category: "Italian",
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900",
    rate: 4.9,
    reviews: 628,
    perTime: 10,
    cookTime: 20,
    servings: 2,

    ingredients: [
      "200g fettuccine pasta",
      "3 tablespoons butter",
      "4 cloves garlic, minced",
      "1 cup heavy cream",
      "1/2 cup grated parmesan cheese",
      "1/2 teaspoon black pepper",
      "1/2 teaspoon salt",
      "1 tablespoon olive oil",
      "Fresh parsley",
    ],

    instructions: [
      "Cook pasta in salted boiling water according to package instructions.",
      "Melt butter and olive oil in a large skillet over medium heat.",
      "Add minced garlic and cook for 1 minute until fragrant.",
      "Pour in heavy cream and stir gently.",
      "Add parmesan cheese, salt, and black pepper.",
      "Add cooked pasta and toss until evenly coated.",
      "Garnish with fresh parsley and extra parmesan before serving.",
    ],

    nutrition: {
      calories: 620,
      protein: "19g",
      carbohydrates: "68g",
      fat: "31g",
      fiber: "3g",
      sodium: "780mg",
    },

    chefTips: [
      "Use freshly grated parmesan for a smoother sauce.",
      "Avoid boiling the cream to prevent separation.",
      "Save some pasta water to adjust the sauce consistency.",
      "Serve immediately while the sauce is creamy.",
    ],
  },

  {
    id: 3,
    name: "Margherita Pizza",
    description:
      "Classic Italian pizza topped with fresh mozzarella, tomatoes, and basil",
    category: "Italian",
    difficulty: "Intermediate",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=900",
    rate: 4.7,
    reviews: 512,
    perTime: 25,
    cookTime: 15,
    servings: 4,

    ingredients: [
      "300g pizza dough",
      "1/2 cup tomato sauce",
      "200g fresh mozzarella cheese",
      "2 tablespoons olive oil",
      "2 fresh tomatoes, sliced",
      "Fresh basil leaves",
      "1/2 teaspoon salt",
      "1/2 teaspoon dried oregano",
      "1/4 teaspoon black pepper",
    ],

    instructions: [
      "Preheat oven to 240°C (465°F).",
      "Roll out pizza dough into a round shape.",
      "Spread tomato sauce evenly over the dough.",
      "Add sliced mozzarella and fresh tomatoes.",
      "Drizzle olive oil and sprinkle oregano, salt, and pepper.",
      "Bake for 12-15 minutes until the crust is golden.",
      "Remove from oven and add fresh basil leaves.",
      "Slice and serve hot.",
    ],

    nutrition: {
      calories: 480,
      protein: "21g",
      carbohydrates: "58g",
      fat: "18g",
      fiber: "3g",
      sodium: "890mg",
    },

    chefTips: [
      "Preheat your oven thoroughly before baking.",
      "Use fresh mozzarella for authentic Italian flavor.",
      "Avoid adding too much sauce to keep the crust crispy.",
      "Add fresh basil after baking to preserve its aroma.",
    ],
  },

  {
    id: 4,
    name: "Classic Beef Burger",
    description:
      "Juicy homemade beef burger with cheddar cheese, lettuce, and special sauce",
    category: "American",
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900",
    rate: 4.9,
    reviews: 892,
    perTime: 15,
    cookTime: 15,
    servings: 2,

    ingredients: [
      "300g ground beef",
      "2 burger buns",
      "2 slices cheddar cheese",
      "2 lettuce leaves",
      "1 tomato, sliced",
      "1/2 onion, sliced",
      "2 tablespoons mayonnaise",
      "1 tablespoon ketchup",
      "1 teaspoon mustard",
      "Salt and black pepper",
    ],

    instructions: [
      "Divide ground beef into two equal portions.",
      "Shape each portion into a burger patty.",
      "Season both sides with salt and black pepper.",
      "Heat a skillet or grill over medium-high heat.",
      "Cook patties for 4-5 minutes per side or until fully cooked.",
      "Add cheddar cheese during the last minute of cooking.",
      "Toast burger buns lightly.",
      "Mix mayonnaise, ketchup, and mustard to make the sauce.",
      "Assemble burgers with sauce, lettuce, tomato, onion, and beef patties.",
      "Serve immediately with your favorite side dish.",
    ],

    nutrition: {
      calories: 680,
      protein: "38g",
      carbohydrates: "42g",
      fat: "36g",
      fiber: "3g",
      sodium: "1050mg",
    },

    chefTips: [
      "Choose ground beef with some fat for a juicy burger.",
      "Avoid pressing the patties while cooking.",
      "Let the patties rest for a few minutes before serving.",
      "Toast the buns to prevent them from becoming soggy.",
    ],
  },

  {
    id: 5,
    name: "Chicken Caesar Salad",
    description:
      "Fresh and crunchy salad with grilled chicken, parmesan, and Caesar dressing",
    category: "Healthy",
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900",
    rate: 4.6,
    reviews: 376,
    perTime: 15,
    cookTime: 15,
    servings: 2,

    ingredients: [
      "2 chicken breasts",
      "4 cups romaine lettuce",
      "1/2 cup croutons",
      "1/4 cup grated parmesan cheese",
      "3 tablespoons Caesar dressing",
      "1 tablespoon olive oil",
      "1 teaspoon garlic powder",
      "1/2 teaspoon black pepper",
      "1/2 teaspoon salt",
      "1 tablespoon lemon juice",
    ],

    instructions: [
      "Season chicken breasts with garlic powder, salt, and black pepper.",
      "Heat olive oil in a skillet over medium heat.",
      "Cook chicken for 6-7 minutes on each side until fully cooked.",
      "Let chicken rest before slicing into strips.",
      "Wash and chop romaine lettuce.",
      "Place lettuce in a large salad bowl.",
      "Add Caesar dressing and toss gently.",
      "Top with sliced chicken, croutons, and parmesan cheese.",
      "Finish with fresh lemon juice and serve.",
    ],

    nutrition: {
      calories: 390,
      protein: "36g",
      carbohydrates: "18g",
      fat: "19g",
      fiber: "4g",
      sodium: "720mg",
    },

    chefTips: [
      "Use fresh and crispy romaine lettuce.",
      "Let chicken rest before slicing to keep it juicy.",
      "Add croutons just before serving.",
      "Use freshly grated parmesan for better flavor.",
    ],
  },

  {
    id: 6,
    name: "Japanese Chicken Ramen",
    description:
      "Warm Japanese noodle soup with tender chicken, eggs, and flavorful broth",
    category: "Asian",
    difficulty: "Intermediate",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=900",
    rate: 4.8,
    reviews: 534,
    perTime: 20,
    cookTime: 30,
    servings: 2,

    ingredients: [
      "200g ramen noodles",
      "250g chicken breast",
      "4 cups chicken broth",
      "2 eggs",
      "2 tablespoons soy sauce",
      "1 tablespoon sesame oil",
      "2 cloves garlic, minced",
      "1 teaspoon fresh ginger",
      "2 spring onions",
      "1 cup sliced mushrooms",
      "Nori sheets",
      "Sesame seeds",
    ],

    instructions: [
      "Boil eggs for 7 minutes, then place them in cold water.",
      "Heat sesame oil in a pot over medium heat.",
      "Add garlic and ginger and cook until fragrant.",
      "Pour in chicken broth and soy sauce.",
      "Bring the broth to a gentle boil.",
      "Add chicken breast and simmer until fully cooked.",
      "Remove chicken and slice into thin pieces.",
      "Cook ramen noodles according to package instructions.",
      "Divide noodles between serving bowls.",
      "Pour hot broth over the noodles.",
      "Top with chicken, boiled eggs, mushrooms, and spring onions.",
      "Garnish with nori sheets and sesame seeds.",
    ],

    nutrition: {
      calories: 560,
      protein: "39g",
      carbohydrates: "64g",
      fat: "15g",
      fiber: "4g",
      sodium: "1350mg",
    },

    chefTips: [
      "Use homemade chicken broth for deeper flavor.",
      "Don't overcook ramen noodles.",
      "Marinate boiled eggs in soy sauce for extra flavor.",
      "Add fresh spring onions just before serving.",
    ],
  },

  {
    id: 7,
    name: "Grilled Chicken Skewers",
    description:
      "Tender grilled chicken pieces marinated with herbs, lemon, and spices",
    category: "Mediterranean",
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=900",
    rate: 4.7,
    reviews: 421,
    perTime: 20,
    cookTime: 15,
    servings: 3,

    ingredients: [
      "500g boneless chicken breast",
      "2 tablespoons olive oil",
      "2 tablespoons lemon juice",
      "3 cloves garlic, minced",
      "1 teaspoon paprika",
      "1 teaspoon dried oregano",
      "1/2 teaspoon cumin",
      "1 teaspoon salt",
      "1/2 teaspoon black pepper",
      "1 red bell pepper",
      "1 green bell pepper",
      "1 red onion",
    ],

    instructions: [
      "Cut chicken into medium-sized cubes.",
      "Mix olive oil, lemon juice, garlic, paprika, oregano, cumin, salt, and pepper.",
      "Add chicken to the marinade and mix well.",
      "Cover and refrigerate for at least 30 minutes.",
      "Cut bell peppers and onion into similar-sized pieces.",
      "Thread chicken and vegetables onto skewers.",
      "Preheat grill to medium-high heat.",
      "Grill skewers for 12-15 minutes, turning occasionally.",
      "Check that chicken is fully cooked.",
      "Serve hot with rice, salad, or flatbread.",
    ],

    nutrition: {
      calories: 320,
      protein: "42g",
      carbohydrates: "12g",
      fat: "12g",
      fiber: "3g",
      sodium: "680mg",
    },

    chefTips: [
      "Marinate chicken for at least 30 minutes.",
      "Cut ingredients into similar sizes for even cooking.",
      "Soak wooden skewers in water before grilling.",
      "Avoid overcrowding the skewers.",
    ],
  },

  {
    id: 8,
    name: "Creamy Tomato Soup",
    description:
      "Smooth and comforting tomato soup with cream, garlic, and fresh basil",
    category: "European",
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=900",
    rate: 4.8,
    reviews: 298,
    perTime: 10,
    cookTime: 25,
    servings: 4,

    ingredients: [
      "800g ripe tomatoes",
      "1 medium onion, chopped",
      "3 cloves garlic, minced",
      "2 tablespoons olive oil",
      "2 cups vegetable broth",
      "1/2 cup heavy cream",
      "1 teaspoon sugar",
      "1 teaspoon salt",
      "1/2 teaspoon black pepper",
      "1 teaspoon dried oregano",
      "Fresh basil leaves",
      "Croutons for serving",
    ],

    instructions: [
      "Wash and roughly chop the tomatoes.",
      "Heat olive oil in a large pot over medium heat.",
      "Add chopped onion and cook until soft.",
      "Add garlic and cook for another minute.",
      "Add tomatoes, sugar, oregano, salt, and black pepper.",
      "Cook for 8-10 minutes until tomatoes soften.",
      "Pour in vegetable broth and simmer for 15 minutes.",
      "Blend the soup until smooth.",
      "Stir in heavy cream and heat gently.",
      "Garnish with fresh basil and croutons before serving.",
    ],

    nutrition: {
      calories: 220,
      protein: "5g",
      carbohydrates: "24g",
      fat: "13g",
      fiber: "5g",
      sodium: "690mg",
    },

    chefTips: [
      "Use ripe tomatoes for the best natural sweetness.",
      "Blend carefully while the soup is hot.",
      "Add cream gradually for a smooth texture.",
      "Serve with toasted bread or grilled cheese.",
    ],
  },

  {
    id: 9,
    name: "Avocado Toast",
    description:
      "Healthy toasted bread topped with creamy avocado, eggs, and fresh seasoning",
    category: "Breakfast",
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=900",
    rate: 4.6,
    reviews: 347,
    perTime: 10,
    cookTime: 5,
    servings: 2,

    ingredients: [
      "2 slices whole grain bread",
      "1 ripe avocado",
      "2 eggs",
      "1 tablespoon lemon juice",
      "1 tablespoon olive oil",
      "1/4 teaspoon chili flakes",
      "1/2 teaspoon salt",
      "1/4 teaspoon black pepper",
      "Cherry tomatoes",
      "Fresh parsley",
    ],

    instructions: [
      "Toast bread slices until golden and crispy.",
      "Cut avocado in half and remove the pit.",
      "Scoop avocado into a bowl and mash with a fork.",
      "Add lemon juice, salt, and black pepper.",
      "Heat olive oil in a skillet.",
      "Cook eggs according to your preference.",
      "Spread mashed avocado over toasted bread.",
      "Place one egg on each slice.",
      "Add cherry tomatoes and chili flakes.",
      "Garnish with fresh parsley and serve immediately.",
    ],

    nutrition: {
      calories: 350,
      protein: "13g",
      carbohydrates: "30g",
      fat: "22g",
      fiber: "9g",
      sodium: "480mg",
    },

    chefTips: [
      "Choose ripe avocados for a creamy texture.",
      "Add lemon juice to prevent avocado from browning.",
      "Use thick slices of whole grain bread.",
      "Add chili flakes for a little extra heat.",
    ],
  },

  {
    id: 10,
    name: "Chocolate Brownies",
    description:
      "Rich and fudgy chocolate brownies with a soft center and crispy top",
    category: "Dessert",
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900",
    rate: 4.9,
    reviews: 756,
    perTime: 15,
    cookTime: 25,
    servings: 9,

    ingredients: [
      "150g dark chocolate",
      "120g unsalted butter",
      "180g granulated sugar",
      "2 large eggs",
      "1 teaspoon vanilla extract",
      "80g all-purpose flour",
      "25g cocoa powder",
      "1/4 teaspoon salt",
      "50g chocolate chips",
      "1/2 teaspoon baking powder",
    ],

    instructions: [
      "Preheat oven to 180°C (350°F).",
      "Line a square baking pan with parchment paper.",
      "Melt dark chocolate and butter together.",
      "Add sugar and whisk until combined.",
      "Add eggs and vanilla extract and mix well.",
      "Sift flour, cocoa powder, salt, and baking powder into the mixture.",
      "Fold gently until just combined.",
      "Stir in chocolate chips.",
      "Pour batter into the prepared baking pan.",
      "Bake for 20-25 minutes until the edges are set.",
      "Allow brownies to cool before cutting into squares.",
      "Serve with ice cream or powdered sugar if desired.",
    ],

    nutrition: {
      calories: 280,
      protein: "4g",
      carbohydrates: "34g",
      fat: "15g",
      fiber: "2g",
      sodium: "120mg",
    },

    chefTips: [
      "Use good-quality dark chocolate for a richer taste.",
      "Don't overmix the batter after adding flour.",
      "Avoid overbaking to keep the center fudgy.",
      "Let brownies cool completely before slicing.",
    ],
  },
];

// var randomRecipe = allRecipes[Math.floor(Math.random() * allRecipes.length)];
// console.log(randomRecipe);

var recipeImgBox = document.getElementById("recipeImg");
var recipeHeaderBox = document.getElementById("recipeHeader");
var timeWarningBox = document.getElementById("timeWarning");
var ingredientsBox = document.getElementById("ingredientsBox");
var instructionsBox = document.getElementById("instructionsBox");
var caloriesAmount = document.getElementById("caloriesAmount");
var proteinAmount = document.getElementById("proteinAmount");
var carbohydratesAmount = document.getElementById("carbohydratesAmount");
var fatAmount = document.getElementById("fatAmount");
var fiberAmount = document.getElementById("fiberAmount");
var sodiumAmount = document.getElementById("sodiumAmount");
var tipsBox = document.getElementById("tipsBox");

function displayRandomRecipe() {
  var randomRecipe = allRecipes[Math.floor(Math.random() * allRecipes.length)];

  recipeImgBox.innerHTML = `<img
                    src="${randomRecipe.image}"
                    class="card-img-top w-100 h-100 object-fit-cover"
                    alt="#"
                  />
                  <div
                    class="position-absolute d-flex rate rounded-5 px-3 py-2 align-items-center"
                  >
                    <i class="fa-solid fa-star me-2"></i>
                    <span class="fw-bold me-2 fs-6">${randomRecipe.rate}</span>
                    <span class="color-gray-500">(${randomRecipe.reviews} reviews)</span>
                  </div>

                  <div
                    class="position-absolute d-flex justify-content-around align-items-center img-content rounded-4 p-3 text-center"
                  >
                    <div class="per-time">
                      <i class="fa-solid fa-clock mb-2 fs-5"></i>
                      <p class="color-gray-500 mb-0 p1">Per Time</p>
                      <p class="color-dark fw-bold mb-0 p2">${randomRecipe.perTime} min</p>
                    </div>
                    <div class="cook-time">
                      <i class="fa-solid fa-fire-burner mb-2 fs-5"></i>
                      <p class="color-gray-500 mb-0 p1">Cook Time</p>
                      <p class="color-dark fw-bold mb-0 p2">${randomRecipe.cookTime} min</p>
                    </div>
                    <div class="servings">
                      <i class="fa-solid fa-user-group mb-2 fs-5"></i>
                      <p class="color-gray-500 mb-0 p1">Servings</p>
                      <p class="color-dark fw-bold mb-0 p2">${randomRecipe.servings} pepole</p>
                    </div>
                    </div>`;

  recipeHeaderBox.innerHTML = `<div class="d-flex mb-2">
                        <span class="difficulty py-1 px-3 me-2 rounded-4"
                          >${randomRecipe.difficulty}</span
                        >
                        <span class="category py-1 px-2 rounded-4">${randomRecipe.category}</span>
                      </div>

                      <h1 class="fw-bold">${randomRecipe.name}</h1>
                      <p class="color-gray-500 mb-0">
                        ${randomRecipe.description}
                    </p>`;

  if (randomRecipe.perTime + randomRecipe.cookTime >= 45) {
    timeWarningBox.innerHTML = `<div class="time-warning-inner p-3 mb-4 rounded-3">
                      <div class="d-flex align-items-center">
                        <i class="fa-solid fa-warning me-2"></i>
                        <div>
                          <p class="fw-bold mb-1 p1">
                            Extended Preparation Time
                          </p>
                          <p class="p2 mb-0">
                            This recipe requires more than 45 minutes to
                            prepare. Plan accordingly!
                          </p>
                        </div>
                      </div>
                    </div>`;
  } else {
    timeWarningBox.innerHTML = "";
  }
  var ingredientsBoxContent = "";
  for (var i = 0; i < randomRecipe.ingredients.length; i++) {
    ingredientsBoxContent += `<li class="d-flex align-items-center mb-3">
                            <span
                              class="rounded-circle me-2 fw-semibold text-white d-flex justify-content-center align-items-center"
                              >${i + 1}</span
                            >
                            ${randomRecipe.ingredients[i]}
                          </li>`;
  }
  ingredientsBox.innerHTML = ingredientsBoxContent;

  var instructionsBoxContent = "";
  for (var i = 0; i < randomRecipe.instructions.length; i++) {
    instructionsBoxContent += `<li class="d-flex gap-2 align-items-center mb-3">
                            <span
                              class="span-1 rounded-3 fw-semibold text-white d-flex justify-content-center align-items-center"
                              >${i + 1}</span
                            >
                            <span class="span-2">
                            ${randomRecipe.instructions[i]}
                            </span>
                          </li>`;
  }
  instructionsBox.innerHTML = instructionsBoxContent;

  caloriesAmount.innerHTML = `${randomRecipe.nutrition.calories} kacl`;
  proteinAmount.innerHTML = `${randomRecipe.nutrition.protein}`;
  carbohydratesAmount.innerHTML = `${randomRecipe.nutrition.carbohydrates}`;
  fatAmount.innerHTML = `${randomRecipe.nutrition.fat}`;
  fiberAmount.innerHTML = `${randomRecipe.nutrition.fiber}`;
  sodiumAmount.innerHTML = `${randomRecipe.nutrition.sodium}`;

  var tipsBoxContent = "";
  for (var i = 0; i < randomRecipe.chefTips.length; i++) {
    tipsBoxContent += `<div
                          class="d-flex align-items-center p-3 mb-3 rounded-3"
                        >
                          <i class="fa-solid fa-circle-check me-2"></i>
                          <p class="mb-0">
                            ${randomRecipe.chefTips[i]}
                          </p>
                        </div>`;
  }
  tipsBox.innerHTML = tipsBoxContent;
}
displayRandomRecipe();

const box = document.querySelector("#nutritionBox");

[...box.querySelectorAll("*")].filter((el) => {
  return el.getBoundingClientRect().right > box.getBoundingClientRect().right;
});

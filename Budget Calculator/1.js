//Variable Declarations
var monthlyTotalIncome = 0;
var monthlyHousingExpenses = 0;
var monthlyTransportationExpenses = 0;
var monthlyMiscellaneousExpenses = 0;
var monthlySavings = 0;
var total = 0;

//Monthly Income Logic
function sumUpMonthlyIncome() {
  let arr = document.getElementsByName("monthlyIncome");

  for (let i = 0; i < arr.length; i++) {
    if (parseInt(arr[i].value)) monthlyTotalIncome += parseInt(arr[i].value);
  }
  document.getElementById("income").innerHTML = "$" + monthlyTotalIncome;
  document.getElementById("totalExpenses").innerHTML = "$" + total;

  document.getElementById("step1").classList.toggle("hidden");
  document.getElementById("step2").classList.toggle("hidden");
  document.getElementById("progress2").classList.toggle("active");
}
document
  .getElementById("income_button")
  .addEventListener("click", sumUpMonthlyIncome);

//Monthly Housing Logic
function sumUpHousingExpenses() {
  let arr = document.getElementsByName("housingExpenses");

  for (let i = 0; i < arr.length; i++) {
    if (parseInt(arr[i].value))
      monthlyHousingExpenses += parseInt(arr[i].value);
  }
  addTotal(monthlyHousingExpenses);
  document.getElementById("housingExpenses").innerHTML =
    "$" + monthlyHousingExpenses;
  document.getElementById("totalExpenses").innerHTML = "$" + total;

  document.getElementById("step2").classList.toggle("hidden");
  document.getElementById("step3").classList.toggle("hidden");
  document.getElementById("progress3").classList.toggle("active");
}
document
  .getElementById("house_expenses_button")
  .addEventListener("click", sumUpHousingExpenses);

//Monthly Transportation Logic
function sumUpTransportationExpenses() {
  let arr = document.getElementsByName("transportationExpenses");

  for (let i = 0; i < arr.length; i++) {
    if (parseInt(arr[i].value))
      monthlyTransportationExpenses += parseInt(arr[i].value);
  }

  document.getElementById("transportationExpenses").innerHTML =
    "$" + monthlyTransportationExpenses;

  addTotal(monthlyTransportationExpenses);
  document.getElementById("totalExpenses").innerHTML = "$" + total;
  let pieChart = document.getElementsByClassName("pie");
  let housingPercentage = getPercentage(monthlyHousingExpenses);
  pieChart[0].style.cssText = `--segment1: ${housingPercentage};`;

  document.getElementById("step3").classList.toggle("hidden");
  document.getElementById("step4").classList.toggle("hidden");
  document.getElementById("progress4").classList.toggle("active");
}
document
  .getElementById("transportation_expenses_button")
  .addEventListener("click", sumUpTransportationExpenses);

//Miscellanouse Logic
function sumUpMiscellaneousExpenses() {
  let arr = document.getElementsByName("miscellaneousExpenses");

  for (let i = 0; i < arr.length; i++) {
    if (parseInt(arr[i].value))
      monthlyMiscellaneousExpenses += parseInt(arr[i].value);
  }
  document.getElementById("miscellaneousExpenses").innerHTML =
    "$" + monthlyMiscellaneousExpenses;

  addTotal(monthlyMiscellaneousExpenses);
  document.getElementById("totalExpenses").innerHTML = "$" + total;

  let pieChart = document.getElementsByClassName("pie");
  let housingPercentage = getPercentage(monthlyHousingExpenses);
  let transportationPercentage =
    getPercentage(monthlyTransportationExpenses) + housingPercentage;
  pieChart[0].style.cssText = `--segment1: ${housingPercentage}; --segment2: ${transportationPercentage};`;

  document.getElementById("step4").classList.toggle("hidden");
  document.getElementById("step5").classList.toggle("hidden");
  document.getElementById("progress5").classList.toggle("active");
}
document
  .getElementById("miscellaneous_expenses_button")
  .addEventListener("click", sumUpMiscellaneousExpenses);

//Savings Logic
function sumUpSavings() {
  let arr = document.getElementsByName("savings");

  for (let i = 0; i < arr.length; i++) {
    if (parseInt(arr[i].value)) monthlySavings += parseInt(arr[i].value);
  }
  document.getElementById("savings").innerHTML = "$" + monthlySavings;

  addTotal(monthlySavings);
  document.getElementById("totalExpenses").innerHTML = "$" + total;

  let pieChart = document.getElementsByClassName("pie");
  let housingPercentage = getPercentage(monthlyHousingExpenses);
  let transportationPercentage =
    getPercentage(monthlyTransportationExpenses) + housingPercentage;
  let miscellaneousPercentage =
    getPercentage(monthlyMiscellaneousExpenses) + transportationPercentage;
  pieChart[0].style.cssText = `--segment1: ${housingPercentage}; --segment2: ${transportationPercentage}; --segment3: ${miscellaneousPercentage}`;

  document.getElementById("step5").classList.toggle("hidden");
  document.getElementById("finish").classList.toggle("hidden");

  finalCalculation();
}
document
  .getElementById("savings_button")
  .addEventListener("click", sumUpSavings);

//Total spending
function addTotal(val) {
  total += val;
}

function getPercentage(val) {
  return val / total * 100;
}

//Final calculation
function finalCalculation() {
  let calc = monthlyTotalIncome - total;
  console.log(calc);
  var calcString = "";
  if (calc < 0) calcString = "You are $" + calc + " under.";
  else calcString = "You have $" + calc + " left over.";
  document.getElementById("finalResults").innerHTML = calcString;
}

//Reset Logic
function reset() {
  monthlyTotalIncome = 0;
  monthlyHousingExpenses = 0;
  monthlyTransportationExpenses = 0;
  monthlyMiscellaneousExpenses = 0;
  monthlySavings = 0;
  total = 0;

  document.getElementById("finish").classList.toggle("hidden");
  document.getElementById("step1").classList.toggle("hidden");

  for (let i = 2; i < 6; i++) {
    document.getElementById("progress"+i).classList.remove("active");
  }

  let pieChart = document.getElementsByClassName("pie");
  pieChart[0].style.cssText = "";
  
  document.getElementById("housingExpenses").innerHTML =
    "$" + monthlyHousingExpenses;
  document.getElementById("transportationExpenses").innerHTML =
    "$" + monthlyHousingExpenses;
  document.getElementById("miscellaneousExpenses").innerHTML =
    "$" + monthlyHousingExpenses;
  document.getElementById("savings").innerHTML =
    "$" + monthlyHousingExpenses;
  document.getElementById("totalExpenses").innerHTML = "$" + total;
}

document
  .getElementById("reset_button")
  .addEventListener("click", reset);

// Main Back Logic
document.getElementById("back_button").addEventListener("click", function() {
  // Hide the finish step
  document.getElementById("finish").classList.toggle("hidden");

  // Show the first step
  document.getElementById("step1").classList.toggle("hidden");

  // Reset progress indicators
  for (let i = 2; i < 6; i++) {
    document.getElementById("progress" + i).classList.remove("active");
  }

  // Reset pie chart (if applicable)
  let pieChart = document.getElementsByClassName("pie");
  pieChart[0].style.cssText = "";

  // Reset displayed values
  document.getElementById("housingExpenses").innerHTML = "$0";
  document.getElementById("transportationExpenses").innerHTML = "$0";
  document.getElementById("miscellaneousExpenses").innerHTML = "$0";
  document.getElementById("savings").innerHTML = "$0";
  document.getElementById("totalExpenses").innerHTML = "$0";

  // Reset calculated variables
  monthlyTotalIncome = 0;
  monthlyHousingExpenses = 0;
  monthlyTransportationExpenses = 0;
  monthlyMiscellaneousExpenses = 0;
  monthlySavings = 0;
  total = 0;

  // Clear final results display
  document.getElementById("finalResults").innerHTML = "";
});

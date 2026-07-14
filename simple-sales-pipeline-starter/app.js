const companyA = "Northwind Traders"; // a STRING - text, wrapped in quotes

// this is a piece of state a factr about our app at a given  moment in ime (it can change)
const valueA = 12000; // a NUMBER = just digits, no quotes, no commas
// this is also a piece of state - another fact about our app - what stage is the deal in?
const stageA = "Lead";

// A second company now arrives....
const companyB = "Umbrella Health";
const valueB = 45000;
const stageB = "Won";

// A third company now arrives...
const companyC = "Not Your Moms or Pops Company";
const valueC = 98000;
const stageC = "Contact";

/* this is a piece of DERIVED state - recall that a deal goes through 5 stages: 
LEAD CONTACT PROPOSAL WON LOST

BUT deals are also either CLOSED or OPEN. Which of these the deal is DEPENDS 
on which of the 5 states mentioned above that the deal is in 
- e.g. if a deal is "WON", it is CLOSED

In other words, isClosed is a piece of DERIVED state
*/

// const isClosed = stage === "Won" || stage === "Lost";

// let openTotal;
// if (isClosed) {
//   openTotal = 0;
// } else {
//   openTotal = value;
// }

const totalEl = document.getElementById("pipeline-total");

function openValue(stage, value) {
  // we're going to check the state of the deal and then calculate that deals open value
  // remember our business logic -- if the deal is open(i.e. stage is NOT "Won" or "Lost")
  // then we return the deals value, else we return 0
  if (stage === "Won" || stage === "Lost") {
    return 0;
  }
  return value;
}

const openTotal =
  openValue(stageA, valueA) +
  openValue(stageB, valueB) +
  openValue(stageC, valueC);
totalEl.textContent = `$${openTotal}`;

/* Alternatavely (string concat - old school JS)
totalEl.textContent = "$" + value
*/

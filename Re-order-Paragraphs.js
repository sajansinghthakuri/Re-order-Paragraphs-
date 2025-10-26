// Allow elements to be dropped into a valid target
function allowDrop(event) {
  // By default, dropping is not allowed — prevent that
  event.preventDefault();
}

// When dragging starts, store the dragged element's ID
function dragStart(event) {
  // The "text/plain" data type is just a label for what we store
  event.dataTransfer.setData("text/plain", event.target.id);
}

// Handle the drop action
function dropIt(event) {
  event.preventDefault(); // Allow dropping

  // Get the ID of the dragged (source) element
  const sourceId = event.dataTransfer.getData("text/plain");
  const sourceElement = document.getElementById(sourceId);
  const sourceParent = sourceElement.parentElement;

  // Get the target element (where the dragged item is dropped)
  const targetElement = document.getElementById(event.target.id);
  const targetParent = targetElement.parentElement;

  // Check if dropping between different lists
  if (sourceParent.id !== targetParent.id) {

    // Prevent dropping a card *inside* another card accidentally
    if (targetElement.className === sourceElement.className) {
      // Drop onto the list container instead of a card
      targetParent.appendChild(sourceElement);
    } else {
      // Drop directly into the list
      targetElement.appendChild(sourceElement);
    }

  } else {
    // Dropping within the same list → swap their text content

    // Store the target's current text
    const tempText = targetElement.textContent;

    // Swap the text between source and target
    targetElement.textContent = sourceElement.textContent;
    sourceElement.textContent = tempText;
  }
}

  // Correct order based on your "Answer: 3, 4, 1, 2, 5"
  const correctOrder = ["card3", "card4", "card1", "card2", "card5"];

  function checkOrder() {
    const list2 = document.getElementById("list2");
    const cards = list2.querySelectorAll(".card:not(.card-header)");
    const currentOrder = Array.from(cards).map(card => card.id);

    // Compare current order to correct order
    let isCorrect = JSON.stringify(currentOrder) === JSON.stringify(correctOrder);

    if (cards.length === 0) {
      alert("Please drag all paragraphs to the 'Re-order Paragraphs' area first.");
      return;
    }

    if (isCorrect) {
      alert("✅ Correct! You have arranged the paragraphs in the right order!");
    } else {
      alert("❌ Incorrect order. Try again!");
    }
  }
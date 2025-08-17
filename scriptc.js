let string = "";
const inputField = document.querySelector(".input");
const buttons = Array.from(document.getElementsByClassName("button"));

// Display value in input
function updateDisplay(val) {
  inputField.value = val;
}

// Sanitize input for allowed characters
function sanitizeInput(str) {
  return str.replace(/[^0-9+\-*/.^%]/g, "");
}

// Evaluate expression safely
function safeEval(expr) {
  expr = expr.replace(/%/g, "/100"); // Handle percentage
  expr = expr.replace(/\^/g, "**");  // Handle power
  expr = sanitizeInput(expr);
  if (/[\+\-\*\/\^]{2,}/.test(expr) || /\.\d*\./.test(expr)) {
    throw new Error("Invalid Expression");
  }
  return Function('"use strict";return (' + expr + ")")();
}

// Button click handler
buttons.forEach((button) => {
  button.addEventListener("click", (e) => {
    let value = e.target.textContent.trim();

    if (value === "AC") {
      string = "";
      updateDisplay("");
    } else if (value === "=") {
      try {
        string = safeEval(string).toString();
        updateDisplay(string);
      } catch {
        updateDisplay("Error");
        string = "";
      }
    } else if (value === "+/-") {
      if (string) {
        if (string.startsWith("-")) {
          string = string.slice(1);
        } else {
          string = "-" + string;
        }
        updateDisplay(string);
      }
    } else {
      // Prevent multiple operators in a row
      if (
        /[+\-*/^]/.test(value) &&
        (string === "" || /[+\-*/^]$/.test(string))
      ) {
        return;
      }
      string += value;
      updateDisplay(string);
    }
  });
});

// Optional: Keyboard support
document.addEventListener("keydown", function (e) {
  if (
    (e.key >= "0" && e.key <= "9") ||
    ["+", "-", "*", "/", ".", "^", "%"].includes(e.key)
  ) {
    string += e.key;
    updateDisplay(string);
  } else if (e.key === "Enter" || e.key === "=") {
    try {
      string = safeEval(string).toString();
      updateDisplay(string);
    } catch {
      updateDisplay("Error");
      string = "";
    }
  } else if (e.key === "Backspace") {
    string = string.slice(0, -1);
    updateDisplay(string);
  } else if (e.key === "Escape") {
    string = "";
    updateDisplay("");
  }
});
const main = document.querySelector("#textEditor");
let lines = [...main.children];

const text = [""];
const textDiv = document.createElement("div");
textDiv.className = "text";
textDiv.textContent = text[0];
main.append(textDiv);
const cursor = {
  line: 0,
  right: 0,
};

function moveCursor(x) {
  document.querySelectorAll("#cursor").forEach((el) => el.remove());

  const cursorDiv = document.createElement("div");

  cursorDiv.id = "cursor";

  lines[cursor.line].innerHTML =
    `<span>${text[cursor.line].slice(0, cursor.right)}</span>` +
    `<div id="cursor"></div>` +
    `<span>${text[cursor.line].slice(cursor.right)}</span>`;
}

document.addEventListener("keydown", (e) => {
  lines = [...main.children];
  if (e.key.length === 1) {
    if (text[cursor.line].length < cursor.right) {
      cursor.right = text[cursor.line].length;
    }
    text[cursor.line] =
      text[cursor.line].slice(0, cursor.right) +
      e.key +
      text[cursor.line].slice(cursor.right);
    cursor.right++;
    moveCursor();
  } else {
    console.log(e.key);
    switch (e.key) {
      case "Enter":
        text.splice(cursor.line + 1, 0, text[cursor.line].slice(cursor.right));
        text[cursor.line] = text[cursor.line].slice(0, cursor.right);
        const newTextLine = document.createElement("div");
        newTextLine.className = "text";

        newTextLine.textContent = text[text.line];
        lines[cursor.line].textContent = text[cursor.line];
        lines[cursor.line].after(newTextLine);

        cursor.line++;
        cursor.right = 0;
        console.log(lines);
        lines = [...main.children];

        moveCursor();

        break;

      case "ArrowUp":
        if (cursor.line > 0) {
          cursor.line--;
          moveCursor();
        }

        break;
      case "ArrowDown":
        if (cursor.line < text.length - 1) {
          cursor.line++;
          moveCursor();
        }
        break;
      case "ArrowLeft":
        if (cursor.right > 0) {
          cursor.right--;
        } else if (cursor.line > 0) {
          cursor.line--;
          cursor.right = text[cursor.line].length;
        }
        moveCursor();

        break;
      case "ArrowRight":
        if (text[cursor.line].length > cursor.right) {
          cursor.right++;
        } else if (cursor.line < text.length - 1) {
          cursor.line++;
          cursor.right = 0;
        }
        moveCursor();

        break;
      case "Backspace":
        if (text[cursor.line].length < cursor.right) {
          cursor.right = text[cursor.line].length;
        }

        if (cursor.right > 0) {
          text[cursor.line] =
            text[cursor.line].slice(0, cursor.right - 1) +
            text[cursor.line].slice(cursor.right);
          cursor.right--;
          moveCursor();
        } else if (cursor.line > 0) {
          cursor.right = text[cursor.line - 1].length;
          text[cursor.line - 1] += text[cursor.line];
          text.splice(cursor.line, 1);
          lines[cursor.line].remove();
          cursor.line--;
          moveCursor();
        }
        break;

      default:
        break;
    }
  }
  navigator.clipboard.readText().then((text) => console.log(text));
  // console.log(lines);

  console.log(text);
  console.log(cursor);
});

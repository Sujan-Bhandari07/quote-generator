<div align="center">

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=4,12,20&height=240&section=header&text=Quote%20Generator&fontSize=56&fontColor=ffffff&fontAlignY=38&animation=twinkling&desc=A%20new%20quote%20with%20every%20click&descSize=20&descAlignY=60" alt="Quote Generator"/>

<a href="https://github.com/Sujan-Bhandari07/quote-generator">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&duration=3000&pause=1000&color=F472B6&center=true&vCenter=true&width=760&height=45&lines=Click+the+button%2C+get+a+new+quote;Short+words+that+inspire;Built+with+HTML%2C+CSS+and+JavaScript;Simple.+Clean.+No+frameworks." alt="Typing animation"/>
</a>

<br/>

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![No Frameworks](https://img.shields.io/badge/Frameworks-None-16A34A?style=for-the-badge)

<br/>

[About](#about) · [Features](#features) · [Tech Stack](#tech-stack) · [Getting Started](#getting-started) · [How It Works](#how-it-works) · [Roadmap](#roadmap)

</div>

<p align="center">
  <img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="divider"/>
</p>

## About

A simple quote generator built with plain **HTML, CSS and JavaScript**. Each time you click the **New Quote** button, a random quote and its author appear on the screen.

## Features

- Shows a random quote and author with one click
- Avoids showing the same quote twice in a row
- Clean, centered card layout
- Responsive on mobile and desktop

> [!NOTE]
> Edit this list to match your app. Typical additions are a copy button, a share on X button, a fade animation, or a dark mode.

## Tech Stack

<table>
  <tr>
    <td><b>Structure</b></td>
    <td><img src="https://skillicons.dev/icons?i=html&theme=dark" alt="HTML"/></td>
  </tr>
  <tr>
    <td><b>Styling</b></td>
    <td><img src="https://skillicons.dev/icons?i=css&theme=dark" alt="CSS"/></td>
  </tr>
  <tr>
    <td><b>Logic</b></td>
    <td><img src="https://skillicons.dev/icons?i=js&theme=dark" alt="JavaScript"/></td>
  </tr>
  <tr>
    <td><b>Tools</b></td>
    <td><img src="https://skillicons.dev/icons?i=git,github,vscode&theme=dark" alt="Tools"/></td>
  </tr>
</table>

<p align="center">
  <img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="divider"/>
</p>

## Getting Started

Clone the repository:

```bash
git clone https://github.com/Sujan-Bhandari07/quote-generator.git
cd quote-generator
```

There is nothing to install. Open `index.html` in your browser, or use a local server such as the VS Code Live Server extension.

## Project Structure

```text
quote-generator/
├── index.html
├── style.css
├── script.js
└── README.md
```

> [!NOTE]
> Adjust the file names to match your project.

## How It Works

1. The quotes are stored in a JavaScript array of objects.
2. When the user clicks **New Quote**, JavaScript picks a random item from the array.
3. The quote text and author are written into the page.

```js
const quotes = [
  { text: "Your quote goes here.", author: "Author Name" },
  { text: "Another quote goes here.", author: "Another Author" },
  // add more quotes
];

const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");
let lastIndex = -1;

function newQuote() {
  let index;
  do {
    index = Math.floor(Math.random() * quotes.length);
  } while (index === lastIndex && quotes.length > 1);

  lastIndex = index;
  quoteEl.textContent = quotes[index].text;
  authorEl.textContent = "— " + quotes[index].author;
}

document.getElementById("new-quote").addEventListener("click", newQuote);
newQuote(); // show a quote when the page loads
```

> [!TIP]
> To add more quotes, add another `{ text, author }` object to the `quotes` array.

> [!NOTE]
> If your app fetches quotes from an API instead of using a local array, update this section to match.

## Roadmap

- [ ] Copy quote button
- [ ] Share on X button
- [ ] Fade animation between quotes
- [ ] Quote categories
- [ ] Dark mode

## Contributing

Suggestions and improvements are welcome. Fork the repository, create a branch, commit your changes, and open a pull request.

## License

No license has been specified for this repository.

<p align="center">
  <img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="divider"/>
</p>

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=14&duration=4000&pause=1500&color=94A3B8&center=true&vCenter=true&width=480&height=30&lines=Words+can+change+your+day.;Made+by+Sujan+Bhandari" alt="Footer"/>

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=4,12,20&height=110&section=footer&animation=twinkling" alt="Footer wave"/>

</div>
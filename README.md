<div align="center">

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=4,12,20&height=240&section=header&text=Quote%20Generator&fontSize=56&fontColor=ffffff&fontAlignY=38&animation=twinkling&desc=A%20new%20quote%20from%20an%20API%20with%20every%20click&descSize=20&descAlignY=60" alt="Quote Generator"/>

<a href="https://github.com/Sujan-Bhandari07/quote-generator">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&duration=3000&pause=1000&color=F472B6&center=true&vCenter=true&width=760&height=45&lines=Click+the+button%2C+fetch+a+new+quote;Quotes+delivered+live+from+an+API;Built+with+HTML%2C+CSS+and+JavaScript;Simple.+Clean.+No+frameworks." alt="Typing animation"/>
</a>

<br/>

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Quotes API](https://img.shields.io/badge/Data-Quotes%20API-8B5CF6?style=for-the-badge&logo=json&logoColor=white)
![No Frameworks](https://img.shields.io/badge/Frameworks-None-16A34A?style=for-the-badge)

<br/>

[About](#about) · [Features](#features) · [Tech Stack](#tech-stack) · [Getting Started](#getting-started) · [How It Works](#how-it-works) · [Roadmap](#roadmap)

</div>

<p align="center">
  <img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="divider"/>
</p>

## About

A simple quote generator built with plain **HTML, CSS and JavaScript**. Each time you click the **New Quote** button, the app fetches a random quote and its author from a **public quotes API** and shows it on the screen. There is no backend and no framework.

## Features

- Fetches a fresh random quote from an API on every click
- Shows the quote text and its author
- Loading message while the quote is being fetched
- Friendly error message if the request fails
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
    <td><b>Data</b></td>
    <td>Public quotes API, fetched with the browser's <code>fetch</code></td>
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

There is nothing to install and no API key to set up. Open `index.html` in your browser, or use a local server such as the VS Code Live Server extension. You need an internet connection, because the quotes come from the API.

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

1. The user clicks **New Quote**.
2. JavaScript sends a request to the quotes API with `fetch`.
3. The API replies with a random quote in JSON format.
4. The quote text and author are written into the page.

The example below uses the free DummyJSON quotes endpoint:

```js
const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");

async function newQuote() {
  quoteEl.textContent = "Loading...";
  authorEl.textContent = "";

  try {
    const response = await fetch("https://dummyjson.com/quotes/random");
    if (!response.ok) throw new Error("Request failed");

    const data = await response.json();
    quoteEl.textContent = data.quote;
    authorEl.textContent = "— " + data.author;
  } catch (error) {
    quoteEl.textContent = "Could not load a quote. Please try again.";
    console.error(error);
  }
}

document.getElementById("new-quote").addEventListener("click", newQuote);
newQuote(); // load a quote when the page opens
```

> [!NOTE]
> Different quote APIs return different field names. If your API is not DummyJSON, change the URL and the fields (`data.quote`, `data.author`) to match its response.

## API

| Detail | Value |
|:--|:--|
| Endpoint | `https://dummyjson.com/quotes/random` |
| Method | `GET` |
| Auth | None |
| Response | `{ "id": 1, "quote": "...", "author": "..." }` |

## Roadmap

- [ ] Copy quote button
- [ ] Share on X button
- [ ] Fade animation between quotes
- [ ] Spinner instead of the loading text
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

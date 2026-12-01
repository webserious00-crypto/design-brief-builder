# Design Brief Builder

A small browser app for freelance designers and creative teams. Turn a project name, goals, audience, deliverables and visual direction into a Markdown brief you can send to a client or teammate.

## Run it

Download or clone this repository, then open `index.html` in a modern browser. The app uses plain HTML, CSS and JavaScript and has no build or install step.

To serve it locally, run `python3 -m http.server 8000` from the project folder and visit [localhost:8000](http://localhost:8000). Clipboard permissions can vary when you open the HTML file directly. If copying is blocked, the app selects the Markdown for manual copying.

## Make a brief

1. Enter your project details, or choose **Load example** on an empty form to try a fictional project.
2. List one deliverable per line. The Markdown preview updates as you type and omits empty sections.
3. Choose **Copy Markdown** or **Download .md** to share or archive the brief.

The draft is stored in the current browser through local storage when available. **Clear fields** also removes the saved draft. The app has no backend and does not send your project details over the network.

## License

MIT. See [LICENSE](LICENSE).

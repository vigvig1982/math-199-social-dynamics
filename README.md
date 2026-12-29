# Math for Social Dynamics

**MATH 199 · First-year seminar · Bridgewater State University**  
Vignon S. Oussa · Fall 2026 classroom edition

[Open the interactive ebook](https://vignonoussa.com/math-for-social-dynamics-ebook/) · [Download the offline student collection](https://github.com/vigvig1982/math-199-social-dynamics/raw/refs/heads/main/MATH_199_Students.zip) · [Browse the 15 investigations](class-notebooks/README.md)

How many people hear a message when two messengers reach the same person? Start with eight people, switch off one bridge and follow the change round by round. The same habit of predicting, checking and comparing carries through repeated rules, local patterns, opinions, cooperation, resources and recommendations.

## Read or teach

1. Extract the student ZIP and open **Start.html** in a modern browser. The book, plots and journal work offline. Download your journal before closing the tab.
2. Open an editable starter in Wolfram Cloud or Mathematica. Evaluate each input with Shift+Enter. Compare your own work with the corresponding edited notebook or plain Wolfram Language source. The text lessons can also be read directly on GitHub.
3. Use the [projects and writing guide](PROJECTS.md) to develop laboratory evidence into reports. The [course map](COURSE-MAP.md) identifies original examples, corrections and new illustrations.

No previous programming or calculus is assumed. The browser runs fixed teaching models. It does not evaluate arbitrary Wolfram code. The reader uses its own random generator. Check patterns and exact invariants when comparing it with the notebooks.

## Autumn cover

The silent [15-second film](assets/autumn.mp4) is an original illustration of a river at sunset. Choose **Pause scene** to stop the film and the moving lights on the graph. **Hide network** leaves the view clear. Select a person with a click, Enter or Space to find the first round they hear the message. Switch off the bridge and try the same person again. Readers who prefer reduced motion see a still frame until they choose to play the scene.

The film and still are embedded in the book. No video service, network connection or sound is needed. The scene pauses when you leave the cover. The class activity has its own play and reset buttons.

## Classroom sources

Use the source buttons under each chapter title to open the corresponding inputs or workshop. The [source index](class-notebooks/records/README.md) pairs nine display notebooks with their chapters. These records preserve 83 substantive input cells and 22 instructional text cells. The Life and opinion workshops include 16 code blocks. Each corresponding class notebook also contains a folded reading copy of the source material before the journal. Double-click the cell group bracket to expand it. The [course map](COURSE-MAP.md) also identifies the two lessons developed from syllabus assignments.

Choose a preset to start an investigation. Pin a run, change one choice, then compare the two diagrams. Use **Inspect the numbers** to check a value or download a CSV. **Add to journal** copies the settings and a short account of the current result. Search includes the notebook transcriptions. Print produces a reading copy with the current diagrams. Use the offline collection for the full code, original records and controls.

## Reuse and rebuild

Download the repository or use a working copy of the teaching kit. The prebuilt offline book is in [book](book/Math_for_Social_Dynamics.html). To customize the schedule, edit **offering.json**. Keep the chapter references between 1 and 15. Dates may be left blank. Duplicate rows or reorder meetings as needed. Edit the term, instructor and section before distributing it. The book keeps its historical credit.

With Python 3.10 or newer, run the following from this folder.

~~~sh
python build.py
python check.py
~~~

The build uses the Python standard library. It generates the book, a WordPress HTML block, fifteen editable class notebooks, fifteen starters, nine display notebooks, two workshop scripts, paired .wl and Markdown files, and **delivery/MATH_199_Students.zip**. If the separate instructor guide is present it also creates a teaching kit. The optional Node.js checks exercise all 15 models. Review the generated reader, then test the notebooks in a licensed Wolfram environment before a new offering. The structural checks do not evaluate the Wolfram kernel.

## Edit the lessons

- **src/lessons.txt**, **src/second.txt** and **src/final.txt** contain the lesson records in order. Separate lessons with a line of three hyphens. The header contains key, title, activity and source separated by vertical bars. The next ten lines contain the question, introduction, formula, worked example, experiment, check, hint, explanation, journal task and source note.
- Add examples in triples of lines, beginning the heading with > and the explanation with =. The middle line is a self-contained Wolfram expression. The simple box writer is for this collection's syntax. Verify new operators and bracket groups if extending it. Starter prompts are in **build.py**.
- **src/studies.txt** and **src/studies2.txt** hold goals, guided investigations and additional examples. **src/edition.py** combines these with the base lessons, builds the notebook records and generates the reader. Keep **src/records.json**, **src/classdata.json** and **src/handouts.json** as the transcription of the source material. Make teaching changes in the edited lessons.
- **src/models.js** contains the core algorithms. **src/studio.js** adds the extended investigations. **src/plates.js**, **src/figures.js**, **src/reader.js**, **src/frame.html** and **src/book.css** handle rendering, controls, markup and styles. The same source produces both the offline and WordPress versions.
- **src/autumn.css** and **src/autumn.js** control the cover and motion preferences. The two media assets are included in the standard build. Optional renderer sources live in **film/**. To render a new version into assets, use Node with Playwright installed, set CHROME_PATH to a Chrome executable that supports the WebCodecs AVC encoder, and run **node film/render.cjs encode 15 455000** from the project folder. This replaces the MP4 and WebP. Run the Python build again to embed them.
- Use **checks.js** for exact cases, limiting settings, validation patterns and invariants. Run the checks again when a model changes. Generated files are overwritten by the next build.
- To host your own version, change the publication and repository URLs in the build and course links in the frame, rebuild, and serve the standalone HTML. There is no server requirement or automatic publishing step.

Course materials by Vignon S. Oussa. OpenAI Codex assisted in adapting the notebooks, creating the browser exercises and checking the models. Newsreader and Source Sans are bundled with their [font notices](assets/FONT-LICENSES.txt). No third-party notebook histories or student records are part of this edition.

# CV village

An interactive CV in the form of a small pixel-art game. Walk through a farm village where each location opens a different section of my CV.

**[Play it in your browser](https://junho322.github.io/cv-game/)**

[![The village square in CV village, with the player standing by a fountain and buttons for each CV section along the bottom](images/village.png)](https://junho322.github.io/cv-game/)

## About

I'm Jun Ho Oh, a Software Engineering Co-op student at McGill University and an aspiring AI engineer. I made CV village to present my background in a more engaging way than a traditional document.

Short on time? Select **Plain CV** in the top-right corner to read everything on one page.

## Explore the village

| Location | CV section |
| --- | --- |
| Home | About me |
| School | Education |
| Workshop | Work experience |
| Garden | Skills |
| Barn | Projects |
| Clubhouse | Extracurricular activities |
| Mailbox | Contact |

## Controls

| Action | Input |
| --- | --- |
| Move | Arrow keys or `W` `A` `S` `D`, or click or tap the ground |
| Go straight to a section | Click or tap a location, or use the buttons at the bottom of the screen |
| Open a nearby section | `E`, `Enter` or `Space`, or select the on-screen prompt |
| Close a section | `Esc`, or select **Close** |

## How it's built

The game is a single HTML file written in plain HTML, CSS and JavaScript, with no frameworks, libraries or build step. It is hosted on GitHub Pages.

- **Graphics:** all artwork is drawn in code on an HTML canvas, so there are no image files.
- **Movement:** a breadth-first search finds the shortest walking route to the selected location.
- **Accessibility:** the CV can be read without playing, and ambient animation is turned off for visitors who prefer reduced motion.

## Run it locally

```bash
git clone https://github.com/Junho322/cv-game.git
cd cv-game
```

Then open `index.html` in any modern browser.

The CV content is stored in the `CV` object near the top of the script in `index.html`, separate from the game code.

## Contact

- GitHub: [Junho322](https://github.com/Junho322)
- LinkedIn: [jun-ho-oh](https://www.linkedin.com/in/jun-ho-oh/)

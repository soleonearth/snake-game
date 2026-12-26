# Snake Game

![Screenshot](./screenshot.png)

A game made in HTML, CSS & JS, using the HTML canvas to render the game, taking inspirations from the snake game that came preinstalled on very old phones.

Rules:

- eat apples
- grow longer
- don't bite yourself
- dont hit the walls

Controls:

- use WASD or arrow keys to move up, left, down and right.

[play it here](https://soleonearth.github.io/snake-game)

## Development story

To make this look good on different screen sizes, I made the canvas a square and have a fixed width of 600px but only till that's less than 90vw, if 90vw is less than 600px, the canvas's width becomes 90vw.

While the rendering context itself works with a fixed 600x600 grid, the browser automatically scales down whatever is drawn to the physical size of the canvas.

One thing I found funny is that the snake could just move back into itself and its instant gameover, to prevent it I maintain two direction values, one for the head, and the other for the body, the head can never move in the opposite direction of the body, and when the snake moves in the direction its facing, its body direction becomes its last head direction.

It was not clear which direction the snake is facing, i.e which direction the snake is going to move in the next "step", so I gave the snake eyes which match the head direction of the snake.

It was hard to see what path the snake was following since the whole snake was a single color, so made it a gradient, starting at black from the head and faiding to the tail.

## Setup Instructions (Run it locally)

clone the repo first:

```
git clone https://github.com/soleonearth/snake-game
cd snake-game
```

start an http server using python:

```
python3 -m http.server
```

or using npm:

```
npx serve -p 8000
```

and visit [localhost:8000](http://localhost:8000)

## AI Disclosure

No AI Used (0%)

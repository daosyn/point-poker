# Slalom Point Planning Poker

Avoid anchoring! Use this tool to vote on estimates for user stories in a way that avoids cognitive biases.

![](screenshot.gif)

## Setup

Make sure to install the dependencies:

```bash
# we use npm as our package manager
npm i
```

## Development Server

Start the development server on `http://localhost:3000`

```bash
npm run dev
```

## Production

Build the application for production:

```bash
npm run build
```

Locally preview production build:

```bash
npm run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.

## Stack

This project is a [Vue.js](https://vuejs.org/) web application built using [Nuxt 3](https://nuxt.com) that concurrently runs a [Socket.io](https://socket.io) server.

## Routes

The pages/routes available are currently:

- `pages/index.vue`: serves as a landing page that prompts for the lobby name and username
- `pages/play.vue`: the main page from which players will participate in planning poker, takes `room` as a path parameter

Nuxt automatically routes these pages according to their file name.
`index.vue` routes to `/` while `play.vue` routes to `/play`.
Check out the [Nuxt documentation](https://nuxt.com/docs/guide/directory-structure/pages) for more information.

Both of these pages are wrapped with `layouts/default.vue`, which contains the header and footer.

## Socket.io

This application uses Socket.io to form a bidirectional, low-latency connection between users so that the game state can be synchronized.

### `modules/socket.io.ts`

This is the server code, which uses a Nuxt hook to piggyback off of the Nuxt server and spin up the Socket.io server.

There are comments in the code to further explain certain functionality, but in general, the server receives emitted events from the clients and does stuff.
After doing stuff, the server will emit an event to all users within a specified room using `io.to(roomName).emit()` to update the game state.

### `utils/connect.ts`

This is the client code.
The `connect` function uses Nuxt composables to update values that are used for the game logic in `play.vue`, which are set via listeners that do stuff when they are triggered by an emitted event from the server.
Contrary to the verbiage, `const socket = io();` is actually what establishes the client-server connection; `connect` merely has all the extra logic to set up the user inside a "room" and initializes all the listeners.

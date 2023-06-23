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

## Jira Integration

The branch feature/PPC-52 contains the beginnings of what a Jira API integration could look like.
On the branch, I (Nora Byrd, nora.byrd@slalom.com) have left comments on my progress and also highlighted important parts of the code, and I've tagged these comments with `NCB` for easy searching.

Currently the branch has an OAuth2 flow that is kicked off when a user selects "Use Jira backlog" in the Host modal from the landing page. I've built an access API in server/API to handle exhanging a Jira authorization code for an access token, and a backlog API to handle calling the board API for issues in the backlog as a proof of concept.

Setting up the environment:

- For developing locally you'll need an .env file containing the variables NUXT_JIRA_CLIENTID and NUXT_JIRA_CLIENTSECRET, whose values can be found in the [Atlassian Developer Console](https://developer.atlassian.com) in the Settings section of the point-planning-poker-integration application

Useful resources:

- Jira Software Cloud's [OAuth2 Reference](https://developer.atlassian.com/cloud/jira/software/oauth-2-3lo-apps/)
- [Jira Board REST API](https://developer.atlassian.com/cloud/jira/software/rest/api-group-board/#api-group-board)
- [Jira Scopes for OAuth2 Apps](https://developer.atlassian.com/cloud/jira/software/scopes-for-oauth-2-3LO-and-forge-apps/)

Important to dos that I didn't get around to before leaving the bench:

- Revoking that access token...
- Error handling for the API calls
- Incorporating the environment variables into the actual deployment/production environment

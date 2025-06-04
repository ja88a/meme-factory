# Meme Factory - Web Frontend Dev

## Project

The **MemeFactory** is a simple Web application that allows to create **[memes](https://en.wikipedia.org/wiki/Internet_meme)** and share them with an online community.

The application consists of 3 screens:

1. **The login page**: Allows you to login with a username and a password
   ![Login screen screenshot](./doc/screenshots/login-screen.png)
2. **The meme feed**: Displays the list of memes with their comments
   ![Meme feed screenshot](./doc/screenshots/meme-feed.png)
3. **The meme creator**: Allows to create a meme by adding a picture and some captions on top of it
   ![Meme creator screenshot](./doc/screenshots/meme-creator.png)

### Tech stack

The project is built the following stack:

- **[React v19](https://react.dev/)**: As a UI framework
- **[TypeScript](https://www.typescriptlang.org/)**: As a scripting language
- **[Vite v6](https://vitejs.dev/)**: For the bundling and the development server
- **[ChakraUI](https://v2.chakra-ui.com/)**: For the design system
- **[TanStack Router](https://tanstack.com/router/latest)**: For the routing
- **[TanStack Query](https://tanstack.com/query/latest)**: For asynchronous state management
- **[React Hook Form](https://react-hook-form.com/)**: For the forms management
- **[Vitest](https://vitest.dev/)**/**[Testing Library](https://testing-library.com/)**/**[MSW](https://mswjs.io/)**: For the unit tests

### Setup

We recommend using **[Node.js v20](https://nodejs.org/en/)** or higher to run this project.

We recommend using **[pnpm](https://pnpm.io/)** as a package manager, but you can also use **[npm](https://www.npmjs.com/)** or **[yarn](https://yarnpkg.com/)** if you prefer.

#### Install

Install the node modules:

```bash
pnpm install
```

#### Run

Once the dependencies are installed, you can locally run the project using the following command:

```bash
pnpm dev
```

You can access the application from `http://localhost:5173/` and you can use the following credentials to login:

- Username: `MemeMaster`
- Password: `password`

#### Build

To build the project for production, you can use the following command:

```bash
pnpm build
```

#### Test

The application comes with some unit tests that you can run by using the following command:

```bash
pnpm test

## Or for the coverage
pnpm coverage
```

### Mozzaik365 REST API

A fully functional REST API is provided and is accessible from `https://fetestapi.int.mozzaik365.net`.

An [OpenAPI documentation](https://fetestapi.int.mozzaik365.net/swagger) is also available.

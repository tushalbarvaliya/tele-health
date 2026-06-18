# react-ts

# Branches
This repository consists of 4 branches:

1. basic – A minimal React setup with TypeScript.
2. kickstart – all features of basic and ShadCN component library and essential development tools. (You're currently on this branch.)
3. with-sidebar – all features of kickstart and sidebar functionality.
4. with-sidebar-and-permission – all features of with-sidebar and permission-based functionality.

## Description

This project is not just a boilerplate - it's a launchpad for your next big React application. It's a carefully curated, feature-rich foundation that lets you hit the ground running. With a focus on performance and best practices, this boilerplate is a starting point that's ready to be transformed into whatever you can dream up. It's like a superhero's utility belt for React development, providing you with the tools you need to create amazing, responsive, and user-friendly web applications.

## Features

- **Vite**: Turbocharge your development with the next-gen front-end build tool.
- **Yarn**: Manage your packages with lightning speed and rock-solid reliability.
- **Typescript**: Say goodbye to runtime errors. Write safer and more reliable code with TypeScript.
- **TailwindCSS**: Unleash your creativity with low-level utility classes.
- **ShadcnUI**: Craft beautiful UIs with this comprehensive component library.
- **Light and Dark mode**: Cater to everyone's preference with a flick of a switch.
- **I18n**: Speak everyone's language with multi-language support.
- **Tanstack Router**: Navigate your app like a pro with type-safe routing.
- **File-based routing**: Simplify your routing with static and dynamic routes.
- **Public and Private routes**: Keep your secrets safe with route protection.
- **Biome.js**: Keep your code clean and consistent with this linter and formatter.
- **Husky**: Keep your project's history clean with Git hooks.
- **Lint Staged**: Only worry about the files you've changed.
- **Commitlint**: Make every commit count with commit message linting.
- **Multiple Env Support**: Adapt to any environment: local, dev, stage, or prod.
- **VS code settings**: Save time and keystrokes with auto-format and import sort.
- **React Hook Form**: Handle your forms with ease.
- **Zod**: Validate your data with precision.
- **PWA ready**: Make your app installable with Progressive Web App readiness.
- **ReduxToolkit**: Manage your global state with Redux's official toolkit.
- **Error Boundary**: Catch and handle errors gracefully.
- **axios**: Make HTTP requests like a boss.

## Installation

This project uses yarn. Go through the following steps to set up the project on your local machine:

1. Clone the repository: `git clone <repository-url>`
2. Install yarn packages: `yarn install`

## Usage

To start the development server, run: `yarn dev`

## Building and Serving

This project uses Vite for building and serving the application. Follow these steps to create a production build and serve it:

1. Create a production build: `yarn build`
   This command will create a `dist` directory with the production-ready build.

2. Serve the production build: `yarn preview`
   This command will start a static server that serves the `dist` directory.

Please note that you should run `yarn build` before `yarn preview` to ensure that the latest build is being served.
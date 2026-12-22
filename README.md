# webpack-template
Template repository for projects using webpack

Installations: `npm install --save-dev webpack webpack-cli webpack-dev-server webpack-merge`

Make `dev` folder for production: `mkdir ./dev`.

Build Project: `npm run build`

Run Dev Server: `npm run dev`

Deploy Project:
1. Ensure all work is commited. Run `git status` to check.
2. Run `git checkout gh-pages && git merge main --no-edit`.
3. Run `npm run build`.
4. Run the following in order:
```bash
git add dist -f && git commit -m "Deployment commit"  
npm run deploy  
git checkout main
```
5. On GitHub, change **Source Branch** to `gh-pages`.

Links:
- [Dev Server](http://localhost:8080/)
- TOP articles for Webpack: 
  1. [Webpack](https://www.theodinproject.com/lessons/javascript-webpack)
  2. [Project: Restaurant Page](https://www.theodinproject.com/lessons/node-path-javascript-restaurant-page)
  3. [Revisiting Webpack](https://www.theodinproject.com/lessons/node-path-javascript-revisiting-webpack)
- [Webpack Modes Tutorial](https://webpack.js.org/guides/production/)

// Import JS modules
import { Item, Project, projectsList } from "./todo.js";

// Import CSS
import "./stylesheets/reset.css";
import "./stylesheets/styles.css";

// Import and use images
import testImagePath from "./images/test-image.jpg";

const testImage = document.createElement("img"); // or you can use `new Image()`
testImage.src = testImagePath;


/*--- Code ---*/

const defaultProject = new Project("Default Project");
const defaultItem = new Item("Default Item", "Hello World!", "2026-12-31-T11:59:59", "low");
defaultProject.addItem(defaultItem);
console.log(defaultProject);

projectsList.addProject(defaultProject);
console.log(projectsList.list);

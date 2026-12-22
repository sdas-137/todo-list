// Import JS modules
import { Item, Project, projectsList } from "./todo.js";
import { updateStorage, updateList } from "./storage.js";

// Import CSS
import "./stylesheets/reset.css";
import "./stylesheets/styles.css";


/*--- Code ---*/

const defaultProject = new Project("Default Project");
const defaultItem = new Item("Default Item", "Hello World!", "2026-12-31-T11:59:59", "low");
defaultProject.addItem(defaultItem);
console.log(defaultProject);

projectsList.addProject(defaultProject);
console.log(projectsList.list);

updateStorage();
console.log(localStorage.getItem("projects"));

updateList();
console.log(projectsList.list);

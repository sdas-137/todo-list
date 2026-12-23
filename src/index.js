// Import JS modules
import { Item, Project, projectsList } from "./todo.js";
import { updateStorage, updateList } from "./storage.js";
import { createItemCard, createProjectCard } from "./dom.js";

// Import CSS
import "./stylesheets/reset.css";
import "./stylesheets/styles.css";


/*--- Code ---*/

const defaultProject = new Project("Default Project");
const defaultItem = new Item("Default Item", "Hello World!", "2026-12-31-T11:59:59", "low");
defaultProject.addItem(defaultItem);
projectsList.addProject(defaultProject);
updateStorage();
updateList();

const area = document.querySelector(".projects");
const test = createProjectCard(defaultProject);
area.appendChild(test);

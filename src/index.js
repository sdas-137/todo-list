// Import JS modules
import { Item, Project, projectsList } from "./todo.js";
import { updateStorage, updateList } from "./storage.js";
import { createProjectFunctionality, createItemFunctionality, populateProjectsList, deleteThingFunctionality } from "./dom.js";

// Import CSS
import "./stylesheets/reset.css";
import "./stylesheets/styles.css";


/*--- Code ---*/

const defaultProject = new Project("Default Project");
const defaultItem = new Item("Default Item", "Hello World!", "2026-12-31T11:59:59", "low");
defaultProject.addItem(defaultItem);
projectsList.addProject(defaultProject);
updateStorage();
updateList();

populateProjectsList();
createProjectFunctionality();
createItemFunctionality();
deleteThingFunctionality();

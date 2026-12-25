// Import JS modules
import { Item, Project, projectsList } from "./todo.js";
import { updateStorage, updateList } from "./storage.js";
import { createProjectFunctionality, createItemFunctionality, populateProjectsList, deleteThingFunctionality } from "./dom.js";

// Import CSS
import "./stylesheets/reset.css";
import "./stylesheets/styles.css";


/*--- Code ---*/
updateList();
updateStorage();
populateProjectsList();
createProjectFunctionality();
createItemFunctionality();
deleteThingFunctionality();

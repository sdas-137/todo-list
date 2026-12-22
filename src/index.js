// Import and use JS
import * as testModule from "./test-module.js";

console.log(testModule.someText);

// Import CSS
import "./stylesheets/reset.css";
import "./stylesheets/styles.css";

// Import and use images
import testImagePath from "./images/test-image.jpg";

const testImage = document.createElement("img"); // or you can use `new Image()`
testImage.src = testImagePath;


console.log("Bye World!");
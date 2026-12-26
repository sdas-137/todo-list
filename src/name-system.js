// Recursive function to repeatedly check repetitions
function resolveNameRecurr(inputName, namesList) {
    for (const item of namesList) {
        if (inputName[0] === item) {
            if (/ \(\d+\)$/.test(item)) {
                inputName[0] = `${inputName[0].slice(0, inputName[0].length - 4)} (${Number(item[item.length - 2]) + 1})`;
            }
            else inputName[0] = `${inputName[0]} (1)`;
            resolveNameRecurr(inputName, namesList);
            break;
        }
    }
    return inputName;
}

function resolveName(inputName, namesList) {
    return resolveNameRecurr([inputName], namesList)[0];
}


// Prettify text showing list of item names under project
function listItems(namesList) {

    if (namesList.length === 0) return "No items";

    let outputString = namesList[0];
    for (let i = 1; i < Math.min(namesList.length, 3); i++) {
        outputString = `${outputString}, ${namesList[i]}`;
    }

    if (namesList.length > 3) outputString = `${outputString}...`;

    return outputString;

}

export { resolveName, listItems };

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

export { resolveName };

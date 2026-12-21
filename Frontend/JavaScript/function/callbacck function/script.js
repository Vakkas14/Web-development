function displayMessage(name, callback) {
    console.log("Hello " + name);

    callback();
}

function showWelcome() {
    console.log("Welcome to JavaScript!");
}

displayMessage("John", showWelcome);

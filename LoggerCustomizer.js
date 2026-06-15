// 1. Create a function expression called simpleLog
const simpleLog = (message) => {
    console.log(message);
};

// 2. Create a function expression called errorLog
const errorLog = (message) => {
    console.log("***" + message + " *** ");
};

// 3. Create a higher-order function statusUpdate
function statusUpdate(message, formatFunc) {
    formatFunc(message);
}

// 4. Call statusUpdate twice with a different formats
statusUpdate("Server started successfully", simpleLog);
statusUpdate("Connection Timeout", errorLog);
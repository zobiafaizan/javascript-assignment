//callback Hell
//Question 1: Student Admission System

function registration(callback) {
    setTimeout(() => {
        console.log("1. Student Registered");
        callback();
    }, 1000);
}

function verification(callback) {
    setTimeout(() => {
        console.log("2. Documents Verified");
        callback();
    }, 1000);
}

function feeSubmission(callback) {
    setTimeout(() => {
        console.log("3. Fee Submitted");
        callback();
    }, 1000);
}

function admissionConfirmation(callback) {
    setTimeout(() => {
        console.log("4. Admission Confirmed");
        callback();
    }, 1000);
}

registration(function () {
    verification(function () {
        feeSubmission(function () {
            admissionConfirmation(function () {
                console.log("Admission Process Completed");
            });
        });
    });
});

//Question 2: Online Shopping Order System

function placeOrder(callback) {
    setTimeout(() => {
        console.log("1. Order Placed");
        callback();
    }, 1000);
}

function payment(callback) {
    setTimeout(() => {
        console.log("2. Payment Completed");
        callback();
    }, 1000);
}

function packOrder(callback) {
    setTimeout(() => {
        console.log("3. Order Packed");
        callback();
    }, 1000);
}

function deliverOrder(callback) {
    setTimeout(() => {
        console.log("4. Order Delivered");
        callback();
    }, 1000);
}

placeOrder(function () {
    payment(function () {
        packOrder(function () {
            deliverOrder(function () {
                console.log("Order Process Completed");
            });
        });
    });
});



//Question 3: Student Result Systemfunction completeTest(callback) {
function completeTest(callback) {
    setTimeout(() => {
        console.log("1. Test Completed");
        callback();
    }, 1000);
}

function calculateMarks(callback) {
    setTimeout(() => {
        console.log("2. Marks Calculated");
        callback();
    }, 1000);
}

function generateResult(callback) {
    setTimeout(() => {
        console.log("3. Result Generated");
        callback();
    }, 1000);
}

function showResult(callback) {
    setTimeout(() => {
        console.log("4. Result Shown");
        callback();
    }, 1000);
}

completeTest(function () {
    calculateMarks(function () {
        generateResult(function () {
            showResult(function () {
                console.log("Result Process Completed");
            });
        });
    });
});


//Promise
//Question 4: Student Pass or Fail
let marks = 75;

let result = new Promise(function (resolve, reject) {

    if (marks >= 50) {
        resolve("Student Passed");
    } else {
        reject("Student Failed");
    }

});

result
    .then(function (message) {
        console.log(message);
    })
    .catch(function (error) {
        console.log(error);
    });

    //Question 5: Check Internet Connection
let internetAvailable = true;

let connection = new Promise(function (resolve, reject) {

    if (internetAvailable) {
        resolve("Internet Connected");
    } else {
        reject("No Internet Connection");
    }

});

connection
    .then(function (message) {
        console.log(message);
    })
    .catch(function (error) {
        console.log(error);
    });

    //Question 6: Data Loading using Promise
let dataPromise = new Promise(function (resolve, reject) {

    setTimeout(function () {
        resolve("Data Loaded Successfully");
    }, 2000);

});

dataPromise
    .then(function (result) {
        console.log(result);
    })
    .catch(function (error) {
        console.log(error);
    });

    //Promise Chaining
    //Question 7: Addition and Multiplication
    let numberPromise = Promise.resolve(10);

numberPromise
    .then(function (number) {
        console.log("Original Number: " + number);
        return number + 5;
    })
    .then(function (number) {
        console.log("After Addition: " + number);
        return number * 2;
    })
    .then(function (number) {
        console.log("Final Result: " + number);
    });



//Question 8: Student Marks Calculation
let marksPromise = Promise.resolve(70);

marksPromise
    .then(function (marks) {
        console.log("Original Marks: " + marks);
        return marks + 10;
    })
    .then(function (marks) {
        console.log("Updated Marks: " + marks);
        return marks * 2;
    })
    .then(function (marks) {
        console.log("Final Marks: " + marks);
    });


//Question 9: Student Admission using Promise Chaining

function registration() {
    return new Promise(function (resolve) {
        setTimeout(function () {
            console.log("1. Student Registered");
            resolve();
        }, 1000);
    });
}

function verification() {
    return new Promise(function (resolve) {
        setTimeout(function () {
            console.log("2. Documents Verified");
            resolve();
        }, 1000);
    });
}

function feeSubmission() {
    return new Promise(function (resolve) {
        setTimeout(function () {
            console.log("3. Fee Submitted");
            resolve();
        }, 1000);
    });
}

function admissionConfirmation() {
    return new Promise(function (resolve) {
        setTimeout(function () {
            console.log("4. Admission Confirmed");
            resolve();
        }, 1000);
    });
}

registration()
    .then(function () {
        return verification();
    })
    .then(function () {
        return feeSubmission();
    })
    .then(function () {
        return admissionConfirmation();
    })
    .then(function () {
        console.log("Admission Process Completed");
    });

    // Step 1: Order Placement using Callback

function placeOrder(callback) {
    setTimeout(function () {
        console.log("1. Order Placed");
        callback();
    }, 1000);
}


// Step 2: Payment Verification using Promise

function verifyPayment() {
    return new Promise(function (resolve, reject) {

        setTimeout(function () {
            let paymentSuccess = true;

            if (paymentSuccess) {
                console.log("2. Payment Verified");
                resolve("Payment Successful");
            } else {
                reject("Payment Failed");
            }

        }, 1000);

    });
}


// Step 3: Order Packing using Promise

function packOrder() {
    return new Promise(function (resolve) {

        setTimeout(function () {
            console.log("3. Order Packed");
            resolve();
        }, 1000);

    });
}


// Step 4: Order Delivery using Promise

function deliverOrder() {
    return new Promise(function (resolve) {

        setTimeout(function () {
            console.log("4. Order Delivered");
            resolve();
        }, 1000);

    });
}


// Complete Process

placeOrder(function () {

    verifyPayment()
        .then(function (message) {
            console.log(message);
            return packOrder();
        })
        .then(function () {
            return deliverOrder();
        })
        .then(function () {
            console.log("Order Process Completed");
        })
        .catch(function (error) {
            console.log(error);
        });

});
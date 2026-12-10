
function handleSubmit() {
    let age = document.getElementById("age").value;
    let name = document.getElementById("name").value;

    if (age === "" || name.trim() === "" || !Number.isFinite(userAge) || userAge <= 0) {
        alert("Please enter valid details.");
        return;
    }

    let promise = new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Number(age) > 18) {
                resolve(resolve(`Welcome ${name}. You can vote.`););
            } else {
                reject(`Oh sorry ${name}. You aren't old enough.`);
            }
        }, 4000);
    });

    promise
        .then((message) => {
            alert(message);
        })
        .catch((message) => {
            alert(message);
        });
}

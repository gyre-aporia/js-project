function wait(){
    return new Promise(function(resolve) {
        setTimeout(function() {
            resolve("Hello from the future!"); 
        }, 2000);
    });
}

let msg = document.getElementById("box");
let btn = document.getElementById("btn");
btn.addEventListener("click", async function() {
    msg.innerText = "Loading ...";
    let result = await wait();
    msg.innerText = result;
});
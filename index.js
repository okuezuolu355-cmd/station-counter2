let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count-el")
let count = 0
console.log(saveEl)
function enter() {
    count += 1
    countEl.innerText=count
}
function save() {
    console.log(count)
    let countstr = count + "-"
    saveEl.textContent += countstr  
}
function reset() {
    count = 0
    countEl.innerText=count
}

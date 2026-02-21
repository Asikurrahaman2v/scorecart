let home = 0
let guest = 0

function homeAdd1()
{
    home += 1
    document.getElementById("home").innerText = home 
}
function homeAdd2()
{
    home += 2
    document.getElementById("home").innerText = home 
}
function homeAdd3()
{
    home += 3
    document.getElementById("home").innerText = home 
}
function guestAdd1()
{
    guest += 1
    document.getElementById("guest").innerText = guest
}
function guestAdd2()
{
    guest += 2
    document.getElementById("guest").innerText = guest
}
function guestAdd3()
{
    guest += 3
    document.getElementById("guest").innerText = guest
}
function reset()
{
    home = 0
    guest = 0
    document.getElementById("guest").innerText = guest
    document.getElementById("home").innerText = home
}
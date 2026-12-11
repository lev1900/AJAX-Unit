console.log("JavaScript File is working");

let xhr = new XMLHttpRequest();
xhr.open("GET","data.json");
xhr.onload=function(){
    console.log(xhr.status);
    console.log(xhr.responseText);
}
xhr.onreadystatechange = function(){
    console.log(xhr.readyState);
}
xhr.send();


let dogRequest = new XMLHttpRequest();
dogRequest.open("GET", "https://dog.ceo/api/breeds/image/random");
dogRequest.onload=function(){
    console.log(dogRequest.status);
    console.log(dogRequest.responseText);
}
dogRequest.onreadystatechange = function(){
    console.log(dogRequest.readyState);
}
dogRequest.send();

/*
1. let xhr = new XMLHttpRequest();
2. dogRequest.send();
3. file not found
4. property because it tell you if the reuqest is done.


*/








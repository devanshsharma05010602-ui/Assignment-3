const greeting = document.getElementById("greeting");

const colors = ["red","blue","green","yellow"];
colors.forEach(color => {
    document.getElementById(color).addEventListener("click", function(){
        this.style.backgroundColor = color;
    });
});

document.getElementById("greetBtn").addEventListener("click",function(){
    const name = document.getElementById("username").value.trim();
    greeting = greeting.textContent = "Hello , " + name ;
    
    
});


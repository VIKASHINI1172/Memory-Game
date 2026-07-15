var bc = ['red', 'blue', 'green', 'yellow'];
var gamepattern = [];
var clicked =[];
var started=false;
var level = 0;

$(document).keypress(function(){
    if(!started){
        $("#level-title").text("Level " + level);
        ns();
        started=true;
    }
});


$(".btn").click(function(){
    var userchosen = $(this).attr("id");
    clicked.push(userchosen);
    playsound(userchosen);
    animatepress(userchosen);
    checkans(clicked.length-1);
})

function checkans(currl){
    if (gamepattern[currl]===clicked[currl]){
        console.log("Success");
        if(clicked.length === gamepattern.length){
            setTimeout(function() {
                ns();
            },1000);
        }
    }
    else{
        console.log("wrong");
        playsound("wrong");
        $("body").addClass("game-over");
        setTimeout(function () {
            $("body").removeClass("game-over");
        },200);

        $("#level-title").text("Game Over, Press any key to Restart");
        startOver();
    }
}


function ns(){

    clicked=[];
    level++;
    $("#level-title").text("Level " + level);
var n =  Math.floor(Math.random() * 4);
var chosen = bc[n];
gamepattern.push(chosen);

$("#" + chosen).fadeIn(100).fadeOut(100).fadeIn(100);
//var audio = new Audio("sounds/" + chosen +".mp3");
//audio.play();

playsound(chosen);


}

function playsound(name){
    var aud = new Audio("sounds/" + name + ".mp3");
    aud.play();
}

function animatepress(name){
    $("#" + name).addClass("pressed");
    setTimeout(function (){
        $("#" + name).removeClass("pressed");

    },100);

}


function startOver() {
    level=0;
    gamePattern = [];
    started = false;

}













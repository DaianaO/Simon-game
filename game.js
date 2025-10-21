
var buttonColors = ["red", "blue", "green", "yellow"];

var gamePattern = [];
var userClickedPattern = [];

// console.log(gamePattern);

// console.log(userClickedPattern);

var started = false;
var level = 0;

$(document).keypress(function() {
    if (!started) {
        $("#level-title").text("Level " + level);
        nextSequence();
        started = true;
    }
});

$(".btn").on("click", function(){

    var userChosenColor = $(this).attr("id");
    userClickedPattern.push(userChosenColor);

    playSound(userChosenColor);
    animatePress(userChosenColor);

    checkAnswer(userClickedPattern.length-1);
});

function checkAnswer(currentLevel){
//     var currentLevel = userClickedPattern;
//     if (currentLevel === gamePattern){
//         return "success";
//     } else{
//         return "wrong";
//     }

if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {
    console.log("success");


if (userClickedPattern.length === gamePattern.length){
    setTimeout(function () {
        nextSequence();
      }, 1000);

}} else {
    // console.log("wrong");
    // wrongSound();
    playSound("wrong");
    $("body").addClass("game-over");

    setTimeout(function () {
        $("body").removeClass("game-over");
      }, 200);

      $("#level-title").text("Game Over, Press Any Key to Restart" );
    startOver();
    
  }
}

function startOver(){
    level = 0;
    started = false;
    gamePattern = [];
}


function nextSequence(){
    userClickedPattern = [];
    level++;
    $("#level-title").text("Level " + level);
    var randomNumber = Math.floor(Math.random()*4);
    var randomChosenColor = buttonColors[randomNumber];
    gamePattern.push(randomChosenColor);

    $("#" + randomChosenColor).animate({opacity: 0}).animate({opacity: 1}, 100 );
    // return randomNumber;
    playSound(randomChosenColor);
}

// console.log(nextSequence());



// var userChosenColor=randomChosenColor;
// $("#" + randomChosenColor).on("click", function(){
//     $("#" + randomChosenColor).animate({opacity: 0}).animate({opacity: 1}, 100 );
// });



function playSound(name) {
    var audio = new Audio("sounds/" + name + ".mp3");
    audio.play();
  }

  function wrongSound() {
    var wrong = new Audio("sounds/wrong.mp3");
    wrong.play();
  }


// for (var i=0;i< document.querySelectorAll("#" + randomChosenColor).length;i++){
    // document.querySelectorAll("#blue")[i].addEventListener("click" , function (){
    //     var blue = new Audio ('sounds/blue.mp3');
    //     blue.play();
    //     });
    // document.querySelectorAll("#yellow")[i].addEventListener("click" , function (){
    //     var yellow = new Audio ('sounds/yellow.mp3');
    //     yellow.play();
    //     });
    // document.querySelectorAll("#green")[i].addEventListener("click" , function (){
    //     var green = new Audio ('sounds/green.mp3');
    //     green.play();
    //     });
    //  document.querySelectorAll("#red")[i].addEventListener("click" , function (){
    //     var red = new Audio ('sounds/red.mp3');
    //     red.play();
    //     });

function animatePress(currentColor){
    // $("#" + currentColor).on("click", function(){
        $("#" + currentColor).addClass("pressed");
        setTimeout(function () {
            $("#" + currentColor).removeClass("pressed");
          }, 100);
        }


// $(document).ready(function(){
//     var level = 1;
//     var started = false;
//     $(document).on("keydown", nextSequence),
//     function handleKeyDown(event) {
//         if (level < maxLevel) {
//             level++;
//             $('#level-title').text(level);
//           } else {
//             alert('Congratulations! You have completed all levels.');
//           }
//     }
// });

// function startGame() {
//     if (!started) {
//       started = true;
//       $(document).on('keydown', handleKeyDown);
//     }
//   }


// var started = false;
// for (var level=0; level<=1;level++){
//     $(document).on("keydown", nextSequence),
//     started = true;
// };
// for (var level=0; level<=1;level++){
//     $("h1").text("level " + level);
// };



function generateWorkout(){

let goal=document.getElementById("goal").value;

let workout="";

if(goal=="Weight Loss"){

workout=

`
<h2>Workout Plan</h2>

<ul>

<li>5 min Warm-up</li>

<li>Jumping Jacks - 3 x 20</li>

<li>Mountain Climbers - 3 x 15</li>

<li>Burpees - 3 x 10</li>

<li>Plank - 60 sec</li>

<li>Stretching</li>

</ul>

`;

}

else if(goal=="Muscle Gain"){

workout=

`

<h2>Workout Plan</h2>

<ul>

<li>Warm-up</li>

<li>Push-ups 4 x 12</li>

<li>Squats 4 x 15</li>

<li>Dumbbell Press 3 x 12</li>

<li>Lunges 3 x 12</li>

<li>Cool Down</li>

</ul>

`;

}

else{

workout=

`

<h2>Workout Plan</h2>

<ul>

<li>Warm-up</li>

<li>Push-ups</li>

<li>Squats</li>

<li>Plank</li>

<li>Stretching</li>

</ul>

`;

}

document.getElementById("result").innerHTML=workout;

}
function coach(){

const prompt =
document.getElementById(
"coachPrompt"
).value.toLowerCase();

let output = "";

if(prompt.includes("fruit")){

output = `
<h2>Fruit Strategy</h2>

<ul>
<li>Think geographically</li>
<li>Explore Asia</li>
<li>Look at wild fruits</li>
<li>Look at historical fruits</li>
</ul>
`;

}
else if(prompt.includes("animal")){

output = `
<h2>Animal Strategy</h2>

<ul>
<li>Use taxonomy</li>
<li>Study island species</li>
<li>Explore endangered animals</li>
<li>Focus on remote habitats</li>
</ul>
`;

}
else{

output = `
<h2>General Strategy</h2>

<ul>
<li>Geography</li>
<li>History</li>
<li>Science</li>
<li>Culture</li>
<li>Niche hobbies</li>
</ul>
`;

}

document.getElementById(
"coachResults"
).innerHTML = output;

}
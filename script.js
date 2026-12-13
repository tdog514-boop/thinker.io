function analyze(){

const answer =
document.getElementById("answer")
.value
.toLowerCase();

const common = [
"apple",
"banana",
"orange",
"dog",
"cat",
"eagle"
];

let score =
common.includes(answer)
? 15
: 80;

document.getElementById(
"results"
).innerHTML =

`
<h2>Analysis</h2>

<p>
Estimated Rarity:
${score}/100
</p>

<p>
The real goal is learning
how to discover answers,
not memorizing them.
</p>
`;

}
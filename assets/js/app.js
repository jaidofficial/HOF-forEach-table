const cl = console.log;

let player = [
    {
        fname: "Virat",
        lname: "Kohli",
        email: "virat@gmail.com",
        jerseyNo: 18
    },
    {
        fname: "Rohit",
        lname: "Sharma",
        email: "rohit@gmail.com",
        jerseyNo: 45
    },
    {
        fname: "MS",
        lname: "Dhoni",
        email: "dhoni@gmail.com",
        jerseyNo: 7
    }
];


const playerInfo = document.getElementById("playerInfo");

let result ='';

player.forEach((params, i) => {
	
	result += ` <tr>
                  	<td>${i + 1}</td>
                  	<td>${params.fname} ${params.lname}</td>
                  	<td>${params.email}</td>
                  	<td>${params.jerseyNo}</td>
                  	<td>
                    	<button class="btn btn-sm btn-outline-primary">Edit</button>
                  	</td>
                  	<td>
                    	<button class="btn btn-sm btn-outline-danger">Remove</button>
                  	</td>
                </tr>`
})


cl(result);

playerInfo.innerHTML = result;







// cl(players);
// cl(players[2].name);
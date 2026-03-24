const human =[
    "Mac","Childs","Nauls"
];
const things =[
    "Blair","Dog"
];
let cast = human.concat(things);
const worldItems = [
    {
        name: "Helicopter",
        explosive: true,
        destroyed: true
    },
    {
        name: "Pistol",
        explosive:true,
        destroyed: false
    },
    {
        name: "Dynamite",
        explosive: true,
        destroyed:true
    }
]
//1a
for(let i = 0;i <=4;i++){
    console.log(i);
};
//1b
for(let i = human.length - 1;i >=0;i--){
    console.log(human[i]);
};
//1c
for (let i = cast.length - 1;i >=0;i--){
    console.log(`${i+1}: ${cast[i]}`);
};
//1d
for(let i = 5;i >=1;i--){
    console.log(i);
    if (i==1){
        console.log("go!");
    };
};
//2a
let count = 1;
while(count<=5){
    console.log(count);
    count++;
};
// 2b
let index = 0;
const target = "Blair";
while (index <= cast.length-1){
    if (cast[index] === target){
        console.log(`Found ${target} at index ${index}`);
        break;
    }
    else{
        index ++;
    }
}
//2c
let lives = 3;
while(lives >= 0){
    console.log(`Lives remaining :${lives}`);
    if (lives == 0){
    console.log("Game Over dude");
    break;
    }
    lives--;
}
//3a
for (const person of human){
    console.log(person);
}
//3b
let specific = "Nauls";
for (const person of cast){
    if (person == specific){
        console.log(`${person} is the chosen one!`)
    }
    else{
        console.log(person);
    }
}
//3c
for (const person of cast){
    if (person == specific){
        continue;
    }
    else{
        console.log(person);
    }
}
//4a
for (const item of worldItems){
    console.log(item);
}
//4b
for (const item of worldItems){
    console.log(item.name);
}
//4c
for (const item of worldItems){
    console.log(`${item.name} is an item in the movie The thing. is it explosive? ${item.explosive} `);
}
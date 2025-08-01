let str = document.getElementById('email').innerText;
console.log(str)

let btn = document.getElementsByClassName('domain');
let len = str.length;

let index_i;
let index_j;

let p = document.createElement('p');


btn[0].onclick = () => {
    for (let i = 0; i < len; i++){
        if (str[i] == '@') {
            index_i = i;
        }
        else if (str[i] == '.') {
            index_j = i;
        }
    }
    let b = str.slice(index_i + 1, index_j); 
    console.log(b);

    p.innerText = b;
    document.body.append(p);

    
}


let imgs = 10;
let img = 1;

document.getElementById('rightButton').onclick = function(e){
    document.getElementById('leftButton').style.display = 'block';
    if(img < 10) {
        img = img+1;
        document.getElementById('imageCounter').innerHTML = img+"/10";
        document.getElementById('img').src = "images/" + img + ".JPG";
        updateTitle(img);
        if(img==10) {
            document.getElementById('rightButton').style.display = 'none';
        }
    } else {
        document.getElementById('rightButton').style.display = 'none';
    }
};

document.getElementById('leftButton').onclick = function(e){
    document.getElementById('rightButton').style.display = 'block';
    if(img > 1) {
        img = img-1;
        document.getElementById('imageCounter').innerHTML = img+"/10";
        document.getElementById('img').src = "images/" + img + ".JPG";
        updateTitle(img);
        if(img==1) {
            document.getElementById('leftButton').style.display = 'none';
        }
    } else {
        document.getElementById('leftButton').style.display = 'none';
    }
};

function updateTitle(e) {
    let desc;
    const descriptions = {
        1: "Main Cell Block",
        2: "Jail Cell Interior",
        3: "Main Cell Block",
        4: "Within the Exterior Wall",
        5: "Overgrown Fortified Door",
        6: "Riot Gear",
        7: "Above Main Cell Block",
        8: "Main Cell Block",
        9: "Main Cell Block",
        10: "Within the Exterior Wall"
    };

    desc = descriptions[e] ?? desc;
    document.getElementById('imgDescription').innerHTML = desc;
};
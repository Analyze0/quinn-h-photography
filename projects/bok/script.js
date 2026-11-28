let imgs = 8;
let img = 1;

document.getElementById('rightButton').onclick = function(e){
    document.getElementById('leftButton').style.display = 'block';
    if(img < 8) {
        img = img+1;
        document.getElementById('imageCounter').innerHTML = img+"/8";
        document.getElementById('img').src = "images/" + img + ".jpg";
        updateTitle(img);
        if(img==8) {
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
        document.getElementById('imageCounter').innerHTML = img+"/8";
        document.getElementById('img').src = "images/" + img + ".jpg";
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
        1: "Auditorium Stage",
        2: "Auditorium Seating",
        3: "Auditorium Ceiling",
        4: "Auditorium Stage",
        5: "Auditorium Seating",
        6: "Auditorium Exits",
        7: "Mifflin Street Exit",
        8: "First Floor Main Hallway",
        9: "Top of Main Staircase",
        10: "Tower Bedroom"
    };

    desc = descriptions[e] ?? desc;
    document.getElementById('imgDescription').innerHTML = desc;
};
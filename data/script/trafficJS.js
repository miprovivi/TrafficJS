var wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/*function combine(imgSources) {
    return Promise.all(imgSources.map(function(url) {
        // load all images
        return new Promise(function(resolve) {
            var img = new Image();
            img.onload = function() { resolve(img); };
            img.src = url;
        });
    })).then(function(images) {
        // create a canvas with required dimensions
        var canvas = document.createElement('canvas');
        var widthtotal = 0;
        var maxheight = 0;
        for (let i = 0; i < imgSources.length; i++) {
            var tmpimg = new Image();
            tmpimg.onload = function() { resolve(tmpimg); };
            tmpimg.src = imgSources[i];
            widthtotal += tmpimg.width;
            if (maxheight < tmpimg.height) {
                maxheight = tmpimg.height;
            }
            
        }
        canvas.width = widthtotal;
        canvas.height = maxheight;

        // draw images to the canvas
        var ctx = canvas.getContext('2d');

        for (let i = 0; i < imgSources.length; i++) {
            ctx.drawImage = array[i];
            
        }

        ctx.drawImage(images[0], 0, 0);
        ctx.drawImage(images[1], 512, 0);
        ctx.drawImage(images[2], 1024, 0);
        ctx.drawImage(images[3], 1536, 0);

        console.log("sucess");
        // return the resulting image in base64 form
        return canvas.toDataURL('image/jpeg');
    });
}*/





async function move(id,sceneId) {
    const busResponse = await fetch('/data/trafficData/traffic.json'); 
    vehicle = await busResponse.json(); 

    
    //console.log(scenes);
    if(document.getElementById("busesScript") === null){
        const response = await fetch('/data/trafficData/scenes.json'); 
        scenes = await response.json(); 
    } else {
        scenes = JSON.parse(document.getElementById("busesScript").textContent);
    }

    for (let i = 0; i < scenes.length; i++) {
        if(sceneId == scenes[i].id){
            console.log("yay found");
            sceneId = i;
            break;
        }
        
    }

    var c = document.getElementById(id);
    var ctx = c.getContext("2d");
    
    
    if (scenes[sceneId].width == "FULL") {
        c.width = window.innerWidth;
    } else {
        c.width = scenes[sceneId].width;
    }

    
    


    while(true ) {
        let img = new Image();

        if (scenes[sceneId].Type == "All") {
            var i = Math.floor(Math.random()*vehicle.length);
        } else if (scenes[sceneId].Type == "One") {
            var i = scenes[sceneId].VehicleId;
        } else {
            do {
                var i = Math.floor(Math.random()*vehicle.length);
            } while (scenes[sceneId].Type != vehicle[i].Type);
        }           
        

        img.src = vehicle[i].File[0];
        await img.decode();
        var name = vehicle[i].Name;
        var speed = vehicle[i].Speed;
        var catenary = vehicle[i].Catenary;

        ctx.font = "20px pixel";
        if(scenes[sceneId].Title){
            ctx.clearRect(0,0, ctx.width, ctx.height);
            ctx.fillText(name,5,15 );
        }

        if (scenes[sceneId].SpeedMultiplier == 0) {
            c.height = img.height+10;
            c.width = img.width+20;
            ctx.drawImage(img, 10,c.height-img.height,img.width,img.height);
            break;
        }

        for (let i = -10; i < c.width+img.width; i+=speed/80){
            ctx.drawImage(img, i-img.width,c.height-img.height,img.width,img.height);
            if(catenary == "Train" && scenes[sceneId].Catenary == true){
                ctx.imageSmoothingEnabled = false;
                ctx.strokeStyle = "#000";
                ctx.beginPath();
                ctx.moveTo(0, c.height-img.height-0.5);
                ctx.lineTo(c.width, c.height-img.height-0.5);
                ctx.lineWidth = 1;
                ctx.stroke();

                ctx.strokeStyle = "#000";
                ctx.beginPath();
                ctx.moveTo(0, c.height-img.height-4.5);
                ctx.lineTo(c.width, c.height-img.height-4.5);
                ctx.lineWidth = 1;
                ctx.stroke();

                for (let i = 0; i < c.width/20; i++) {
                    ctx.strokeStyle = "#000";
                    ctx.beginPath();
                    ctx.moveTo(i*20 +0.5 + (c.width%20)/2 , c.height-img.height-4.5);
                    ctx.lineTo(i*20 +0.5 + (c.width%20)/2 , c.height-img.height-0.5);
                    ctx.lineWidth = 1;
                    ctx.stroke();
                    
                }

                for (let i = -1; i < c.width/400; i++) {

                    for (let j = 0; j < 7; j++) {
                        ctx.strokeStyle = "#000";
                        ctx.beginPath();
                        ctx.moveTo(i*400 + j*57 +0.5 + (c.width%20)/2 , c.height-img.height-20.5);
                        ctx.lineTo(i*400 + j*57 +0.5 + (c.width%20)/2 , c.height-img.height-4.5);
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }   


                    for (let j = 1; j < 10; j++) {
                        ctx.globalCompositeOperation = "destination-out";
                        ctx.lineWidth = 2;
                        ctx.beginPath();
                        ctx.moveTo(i*400 +0.5 + (c.width%400)/2 , c.height-img.height-25-j);
                        ctx.quadraticCurveTo((i+0.5)*400 +0.5,  c.height-img.height-j,(i+1)*400 +0.5 + (c.width%400)/2 , c.height-img.height-25-j);
                        ctx.stroke();
                    }        
                    ctx.globalCompositeOperation = "source-over";
                    ctx.strokeStyle = "#000";
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(i*400 +0.5 + (c.width%400)/2 , c.height-img.height-25);
                    ctx.quadraticCurveTo((i+0.5)*400 +0.5,  c.height-img.height,(i+1)*400 +0.5 + (c.width%400)/2 , c.height-img.height-25);
                    ctx.stroke();
                    
                    ctx.strokeStyle = "#000";
                    ctx.beginPath();
                    ctx.moveTo(i*400 +0.5 + (c.width%400)/2 , c.height-img.height-30);
                    ctx.lineTo(i*400 +0.5 + (c.width%400)/2 , c.height);
                    ctx.lineWidth = 1;
                    ctx.stroke();

                }
            }
            if(catenary == "HSR" && scenes[sceneId].Catenary == true){
                ctx.imageSmoothingEnabled = false;
                ctx.strokeStyle = "#000";
                ctx.beginPath();
                ctx.moveTo(0, c.height-img.height-0.5);
                ctx.lineTo(c.width, c.height-img.height-0.5);
                ctx.lineWidth = 1;
                ctx.stroke();

                ctx.strokeStyle = "#000";
                ctx.beginPath();
                ctx.moveTo(0, c.height-img.height-4.5);
                ctx.lineTo(c.width, c.height-img.height-4.5);
                ctx.lineWidth = 1;
                ctx.stroke();

                for (let i = 0; i < c.width/20; i++) {
                    ctx.strokeStyle = "#000";
                    ctx.beginPath();
                    ctx.moveTo(i*20 +0.5 + (c.width%20)/2 , c.height-img.height-4.5);
                    ctx.lineTo(i*20 +0.5 + (c.width%20)/2 , c.height-img.height-0.5);
                    ctx.lineWidth = 1;
                    ctx.stroke();
                    
                }

                for (let i = -1; i < c.width/700; i++) {

                    for (let j = 0; j < 7; j++) {
                        ctx.strokeStyle = "#000";
                        ctx.beginPath();
                        ctx.moveTo(i*700 + j*100 +0.5 + (c.width%20)/2 , c.height-img.height-20.5);
                        ctx.lineTo(i*700 + j*100 +0.5 + (c.width%20)/2 , c.height-img.height-4.5);
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }   


                    for (let j = 1; j < 10; j++) {
                        ctx.globalCompositeOperation = "destination-out";
                        ctx.lineWidth = 2;
                        ctx.beginPath();
                        ctx.moveTo(i*700 +0.5 + (c.width%700)/2 , c.height-img.height-25-j);
                        ctx.quadraticCurveTo((i+0.5)*700 +0.5,  c.height-img.height-j,(i+1)*700 +0.5 + (c.width%700)/2 , c.height-img.height-25-j);
                        ctx.stroke();
                    }        
                    ctx.globalCompositeOperation = "source-over";
                    ctx.strokeStyle = "#000";
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(i*700 +0.5 + (c.width%700)/2 , c.height-img.height-25);
                    ctx.quadraticCurveTo((i+0.5)*700 +0.5,  c.height-img.height,(i+1)*700 +0.5 + (c.width%700)/2 , c.height-img.height-25);
                    ctx.stroke();
                    
                    ctx.strokeStyle = "#000";
                    ctx.beginPath();
                    ctx.moveTo(i*700 +0.5 + (c.width%700)/2 , c.height-img.height-30);
                    ctx.lineTo(i*700 +0.5 + (c.width%700)/2 , c.height);
                    ctx.lineWidth = 1;
                    ctx.stroke();

                }
            }
            if(catenary == "Tram" && scenes[sceneId].Catenary == true){
                ctx.imageSmoothingEnabled = false;
                ctx.strokeStyle = "#000";
                ctx.beginPath();
                ctx.moveTo(0, c.height-img.height-0.5);
                ctx.lineTo(c.width, c.height-img.height-0.5);
                ctx.lineWidth = 1;
                ctx.stroke();


                for (let i = -1; i < c.width/250; i++) {
                    ctx.strokeStyle = "#000";
                    ctx.beginPath();
                    ctx.moveTo(i*250 +0.5 + (c.width%250)/2 , c.height-img.height-20);
                    ctx.lineTo(i*250 +0.5 + (c.width%250)/2 , c.height);
                    ctx.lineWidth = 1;
                    ctx.stroke();



                    ctx.strokeStyle = "#000";
                    ctx.beginPath();
                    ctx.moveTo(i*250 +0.5 + (c.width%250)/2 , c.height-img.height-15);
                    ctx.lineTo(i*250 +30.5 + (c.width%250)/2 ,  c.height-img.height-2.5);
                    ctx.lineTo(i*250 -30.5 + (c.width%250)/2 ,  c.height-img.height-2.5);
                    ctx.lineTo(i*250 -0.5 + (c.width%250)/2 ,  c.height-img.height-15);
                    ctx.lineWidth = 1;
                    ctx.stroke();
                    
                    ctx.globalCompositeOperation = "destination-out";
                    ctx.strokeStyle = "#000";
                    ctx.beginPath();
                    ctx.moveTo(i*250 +1.5 + (c.width%250)/2 , c.height-img.height-15);
                    ctx.lineTo(i*250 +31.5 + (c.width%250)/2 ,  c.height-img.height-2.5);
                    ctx.lineWidth = 1;
                    ctx.stroke();

                    ctx.strokeStyle = "#000";
                    ctx.beginPath();
                    ctx.moveTo(i*250 -1.5 + (c.width%250)/2 , c.height-img.height-15);
                    ctx.lineTo(i*250 -31.5 + (c.width%250)/2 ,  c.height-img.height-2.5);
                    ctx.lineWidth = 1;
                    ctx.stroke();
                    ctx.globalCompositeOperation = "source-over";
                }
            }
            
            await wait(5);
            ctx.clearRect(i-1-img.width, c.height-img.height, img.width, img.height);
            ctx.clearRect(0,0, ctx.width, ctx.height);
            
            
        }
        ctx.clearRect(0,0, 3000, 3000);
        if(scenes[sceneId].Delai == "Fixed"){
            await wait(scenes[sceneId].DelaiTime[0]);
        }
        if(scenes[sceneId].Delai == "Random"){
            await wait(scenes[sceneId].DelaiTime[0] + Math.floor(Math.random()*(scenes[sceneId].DelaiTime[1] - scenes[sceneId].DelaiTime[0])));
        }
        
        
        
    }
}



async function init() {

    console.log("init");
    
    var allIds = Array.from(document.querySelectorAll('[id]')).map(el => el.id);
    console.log(allIds);

    for (let i = 0; i < allIds.length; i++) {
        if (allIds[i].startsWith("traffic")) {
            var b = document.getElementById(allIds[i]);
            var btx = b.getContext("2d");
            console.log(allIds[i]);
            move(allIds[i],allIds[i].slice(7,allIds[i].length));
        }
    
    }
}

init();



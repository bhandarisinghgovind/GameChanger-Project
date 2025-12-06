
const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});

function firstPageAnim() {
    let t1 =gsap.timeline();
    
    t1.from("#nav",{
        y:-10,
        opacity: 0,
        duration:1.5,
        ease: "expo.inOut"

    })

    .to(".boundingelem",{
        y:0 ,
        duration:1.5,
        delay:-1,
       ease: "expo.inOut"
,
        stagger:.2
    })
    
    .from("#herofooter",{
        y:-10 ,
        opacity:0,
        duration:1.5,
        delay:-1,
        ease: "expo.inOut"

        
    })
}

let timeOut;

function circleMouseScrew() {

    //define default scale value
    let xscale = 1;
    let yscale = 1;
    
    let xprev=0;
    let yprev=0;
     
    window.addEventListener("mousemove", function (dets) {
       this.clearTimeout(timeOut); //it will clrear past time of mouse move
       
       
        // it is for range of the curser to move 
        xscale =gsap.utils.clamp(.8,1.2, dets.clientX- xprev);
        yscale =gsap.utils.clamp(.8,1.2, dets.clientY- yprev);  
      
       xprev= dets.clientX;
       yprev= dets.clientY;

    // console.log(xdiff, ydiff);

    circleMouseFollower(xscale, yscale);
    // this is for timeout
    timeOut = setTimeout(function (){
        document.querySelector("#minicircle").style.transform =`translate(${dets.clientX}px, ${dets.clientY}px) scale(1,1)`;
    }, 100,)
        
    });
        
}

function circleMouseFollower(xscale, yscale){
    window.addEventListener("mousemove", function(dets){
        // console.log(dets.clientX, dets.clientY);
        document.querySelector("#minicircle").style.transform =`translate(${dets.clientX}px, ${dets.clientY}px) scale(${xscale}, ${yscale})`;

    })
}

circleMouseFollower();
firstPageAnim();
circleMouseScrew();


document.querySelectorAll(".elem")
.forEach(function (elem) {
    let rotate = 0;
    let diffrot = 0;

    elem.addEventListener("mouseleave", function(dets){

        gsap.to(elem.querySelector("img"),{
            opacity:0,
            ease: Power3,
            duration: 0.5,
        })
    });

    elem.addEventListener("mousemove", function(dets){

        let diff = dets.clientY - elem.getBoundingClientRect().top;
        diffrot = dets.clientX - rotate;
        rotate=dets.clientX;
        gsap.utils.clamp(-20,20,diff);

        // console.log(details.clientX.clientY);
        gsap.to(elem.querySelector("img"),{
            opacity:1,
            ease: Power3,
            top: diff, 
            left:dets.clientX,
            rotate: gsap.utils.clamp(-20,20, diffrot*0.5),
        })
    });
});
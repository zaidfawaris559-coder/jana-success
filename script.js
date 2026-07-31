document.addEventListener("DOMContentLoaded", () => {

    // كتابة اسم جنى بشكل متحرك
   if (document.querySelector("#typed")) {

    new Typed("#typed", {

        strings: [
            "مبارك النجاح يا جنى ... حلمٌ أصبح حقيقة 🤍✨🎓"
        ],

        typeSpeed: 80,

        showCursor: true,

        cursorChar: "|",

        loop: false,

        backSpeed: 0,

        onComplete: function(self) {

            self.cursor.style.display = "none";

        }

    });

}

    // حركة ظهور البطاقات
    if (document.querySelector(".glass")) {

        gsap.from(".glass", {

            duration: 2,
            opacity: 0,
            y: 80,
            scale: 0.8,
            ease: "elastic"

        });

    }



    // زر الاحتفال الرئيسي
    const button = document.getElementById("celebrate");

    if (button) {

        button.addEventListener("click", () => {

            launchFireworks();

            button.innerHTML =
            "🎆 مبروك يا جنى 🎆";

        });

    }



    // تحريك النجوم بالماوس
    const stars = document.getElementById("stars");

    if (stars) {

        document.addEventListener("mousemove", (e)=>{

            let x = e.clientX / window.innerWidth;
            let y = e.clientY / window.innerHeight;

            stars.style.transform =
            `translate(${x*20}px,${y*20}px)`;

        });

    }



    // العناصر العائمة
    const floating = document.getElementById("floating-elements");

    const symbols = [
        "❤️",
        "🌸",
        "🎓",
        "✨"
    ];


    function createFloating(){

        if (!floating) return;

        const item = document.createElement("div");

        item.className = "floating-item";

        item.innerHTML =
        symbols[Math.floor(Math.random()*symbols.length)];


        item.style.left =
        Math.random()*100 + "vw";


        item.style.animationDuration =
        (5 + Math.random()*8) + "s";


        item.style.fontSize =
        (15 + Math.random()*35) + "px";


        floating.appendChild(item);


        setTimeout(()=>{

            item.remove();

        },12000);

    }


    setInterval(createFloating,6500);



    // توهج الماوس
    const glow = document.getElementById("mouse-glow");


    if(glow){

        document.addEventListener("mousemove",(e)=>{

            glow.style.left =
            e.clientX + "px";

            glow.style.top =
            e.clientY + "px";

        });

    }



    // زر الموسيقى
    const musicBtn = document.getElementById("music-btn");
    const music = document.getElementById("music");

    let playing = false;


    if(musicBtn && music){

        musicBtn.addEventListener("click",()=>{


            if(!playing){

                music.play();

                musicBtn.innerHTML =
                "⏸️ إيقاف الموسيقى";

                playing = true;

            }

            else{

                music.pause();

                musicBtn.innerHTML =
                "🎵 تشغيل الموسيقى";

                playing = false;

            }


        });

    }



    // شاشة البداية
    const enterBtn = document.getElementById("enter");
    const intro = document.getElementById("intro");


    if(enterBtn && intro){

        enterBtn.addEventListener("click",()=>{


            intro.style.transition =
            "opacity 1s ease";


            intro.style.opacity = "0";


            setTimeout(()=>{

                intro.style.display = "none";

            },1000);



            launchFireworks();


            if(music){

                music.play();

            }


        });

    }


});



// وظيفة الألعاب النارية 🎆
function launchFireworks(){

    if(typeof confetti === "function"){

        confetti({

            particleCount:300,
            spread:180,
            origin:{
                y:0.6
            }

        });


        setTimeout(()=>{

            confetti({

                particleCount:150,
                spread:200,

                colors:[
                    "#ffd700",
                    "#ff69b4",
                    "#00ffff",
                    "#ffffff"
                ]

            });

        },500);

    }

}
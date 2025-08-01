const blk_pitn = {
        block1: [[0, 1], [0, 0], [-1, 0], [-1, -1]],
        block2: [[0, 1], [0, 0], [-1, 0], [0, -1]],
        block3: [[-1, 1], [0, 0], [-1, 0], [-1, -1]],
        block4: [[0, 1], [0, 0], [-1, 0], [-1, -1]], /* 1 */
        block5: [[-1, 1], [0, 0], [-1, 0], [0, -1]],
        block6: [[0, -1], [0, 0], [-1, 0], [1, -1]],
        block7: [[-1, -1], [0, 0], [-1, 0], [1, 0]],
        block8: [[-1, 1], [0, 0], [-1, 0], [-1, -1]], /* 3 */
        block9: [[0, -1], [0, 0], [-1, 0], [1, 0]],
        block10: [[-1, 1], [0, 0], [-1, 0], [1, 0]],
        block11: [[2, 0], [0, 0], [-1, 0], [1, 0]], /* — */
        block12: [[0, 1], [0, 0], [-1, 0], [0, -1]], /* 2 */
        block13: [[0, 1], [0, 0], [-1, 0], [-1, -1]], /* 1 */
        block14: [[1, 1], [0, 0], [-1, 0], [1, 0]],
        block15: [[1, -1], [0, 0], [-1, 0], [1, 0]],
        block16: [[-1, -1], [0, 0], [-1, 0], [1, 0]], /* 7 */
        block17: [[0, 1], [0, 0], [-1, 0], [0, -1]], /* 2 */
        block18: [[0, 1], [0, 0], [-1, 0], [-1, -1]], /* 1 */
        block19: [[0, -1], [0, 0], [-1, 0], [1, 0]], /* 9 */
        block20: [[1, -1], [0, 0], [-1, 0], [1, 0]],
        block21: [[0, 1], [0, 0], [-1, 0], [-1, -1]], /* 1 */
        block22: [[1, 1], [0, 0], [-1, 0], [1, 0]], /* 14 */
        block23: [[0, 2], [0, 0], [0, -1], [0, 1]]      /* | */
    },
    offset_pitn = {
        block1: [5, 3],
        block2: [5, 1],
        block3: [3, 4],
        block4: [3, 2],
        block5: [3, -1],
        block6: [2, 5],
        block7: [2, 1],
        block8: [1, -1],
        block9: [1, -3],
        block10: [1, 2],
        block11: [0, 3],
        block12: [0, 0], 
        block13: [-1, -4],
        block14: [0, -2],
        block15: [-2, 4],
        block16: [-2, 2],
        block17: [-2, 0],
        block18: [-3, -2],
        block19: [-4, 0],
        block20: [-3, 5],
        block21: [-5, 3],
        block22: [-4, 1],
        block23: [-6, 1]   
    };

let blocks = document.getElementsByClassName("block"),
    block = blocks[0],
    love = document.getElementsByClassName("love")[0],
    timer = null,
    index = 0, 
    clone_block;    

block.style.top = "50%";
block.style.left = "50%";
block.style.margin = "-20px 0 0 -20px";

const block_left = parseFloat(window.getComputedStyle(block, null).left.slice(0, -2)),
    block_top = parseFloat(window.getComputedStyle(block, null).top.slice(0, -2));

function Next() {
    if (++index >= 24) {
        clearInterval(timer);

        Rise();
        return;
    }

    block.style.visibility = "visible"; 

    block.style.left = block_left + 40 * offset_pitn["block" + index][0] + "px";
    block.style.top = block_top - 40 * offset_pitn["block" + index][1] + "px";
    for (let i = 0; i < block.children.length; i++) {
        block.children[i].style.left = blk_pitn["block" + index][i][0] * -40 + "px";
        block.children[i].style.top = blk_pitn["block" + index][i][1] * -40 + "px";
    }

    clone_block = block.cloneNode(true);
    love.appendChild(clone_block);

    if (love.children.length >= 24) {
        blocks[blocks.length - 1].children[2].style.display = "none";
        block.style.display = "none";   
    }
}

function Rise() {
    console.log("开始升空");
    let timer2 = null,
        distance = 0;
    const target = 120, 
        speed = 1;

    let love_top = parseFloat(window.getComputedStyle(love, null).top.slice(0, -2));


    timer2 = setInterval(() => {
        distance += speed;
        // console.log(distance);
        if (distance >= target) {
            clearInterval(timer2);

            console.log("升空完毕");
            // Tampilkan animasi petasan & bunga-bunga
            showFireworkWithFlowers();
        }

        love.style.top = (love_top - distance) + "px";

    }, 22);
}

// Misal, setelah semua blok love muncul, panggil fungsi berikut:
function showHappyBirthdayMessage() {
    if (document.querySelector('.happy-birthday-message')) return;
    const msg = document.createElement('div');
    msg.className = 'happy-birthday-message';
    msg.innerHTML = '<span class="flower left">🌸</span> Happy Birthday <span class="flower right">🌼</span>';
    document.body.appendChild(msg);
}

// Contoh: Jika ada fungsi callback setelah animasi love selesai, panggil showHappyBirthdayMessage()
// Misal, di bagian akhir animasi love:
showHappyBirthdayMessage();

function showFireworkWithFlowers() {
    // Jumlah petasan
    const fireworkCount = 5;
    for (let f = 0; f < fireworkCount; f++) {
        setTimeout(() => {
            createSingleFirework();
        }, f * 500);
    }
    // Setelah semua petasan selesai, tampilkan ucapan
    setTimeout(() => {
        showBirthdayWishes();
    }, fireworkCount * 500 + 2200); // jeda setelah petasan selesai
}

function createSingleFirework() {
    // Pilih posisi random di layar (20% - 80% lebar & 20% - 70% tinggi)
    const left = 20 + Math.random() * 60;
    const top = 20 + Math.random() * 50;

    const firework = document.createElement('div');
    firework.className = 'firework';
    firework.style.left = left + 'vw';
    firework.style.top = top + 'vh';
    document.body.appendChild(firework);

    // Pilihan bunga-bunga (emoji)
    const flowers = ['🌸','🌼','🌺','🌻','💐','🌷','🌹'];
    const count = 14 + Math.floor(Math.random() * 5); // jumlah partikel bunga random 14-18
    const radius = 80 + Math.random() * 60; // radius ledakan random

    for (let i = 0; i < count; i++) {
        const angle = (2 * Math.PI / count) * i;
        const tx = Math.cos(angle) * radius;
        const ty = Math.sin(angle) * radius;
        const rot = (Math.random() * 360 - 180) + 'deg';
        const flower = document.createElement('span');
        flower.className = 'flower-particle';
        flower.innerText = flowers[Math.floor(Math.random() * flowers.length)];
        flower.style.setProperty('--tx', `${tx}px`);
        flower.style.setProperty('--ty', `${ty}px`);
        flower.style.setProperty('--rot', rot);
        firework.appendChild(flower);
    }

    // Hapus elemen setelah animasi selesai
    setTimeout(() => {
        firework.remove();
    }, 2400);
}

function showBirthdayWishes() {
    const wishes = [
        "Selamat ulang tahun Laily Silvani! 🎂",
        "Semoga selalu sehat, bahagia, dan penuh cinta 💖",
        "Semoga semua impianmu tercapai 🌸",
        "Diberikan umur berkah, rezeki melimpah, dan teman-teman yang baik 🌷",
        "Tetap jadi Laily yang ceria dan semangat! 🥰",
        "Barakallah fii umrik, semoga Allah selalu melindungi dan memberkahi langkah kamu 🤲",
        "Semoga hari-harimu selalu dipenuhi senyuman dan tawa! 😁",
        "Semoga sukses selalu menyertai setiap langkahmu! ✨",
        "INI SEBUAH UCAPAN DARI SUAMI MASA DEPAN KAMU 💞",
        "Semoga setiap harapan dan doamu dikabulkan Allah SWT 🙏",
        "Semoga selalu diberikan kemudahan dalam segala urusanmu 🌈",
        "Semoga semakin dewasa, bijaksana, dan tetap rendah hati 🌻",
        "Semoga cinta dan kasih sayang selalu menghangatkan hidupmu 💗",
        "Semoga selalu menjadi inspirasi bagi banyak orang! 🌟",
        "Semoga tahun ini lebih indah dari tahun-tahun sebelumnya 🎉",
        "Semoga selalu diberi kekuatan menghadapi segala tantangan 💪",
        "Semoga selalu dikelilingi kebahagiaan and keberkahan 🍰",
        "Semoga hubungan kita selalu abadi! 👭",
        "Semoga setiap langkahmu selalu dalam lindungan-Nya 🕊️",
        "Selamat bertambah umur, semoga semakin cantik luar dalam! 💃"
    ];
    // spawn wishes secara looping dan random
    function spawnWishLoop() {
        // Pilih ucapan random
        const wishText = wishes[Math.floor(Math.random() * wishes.length)];
        showSingleWish(wishText);
        setTimeout(spawnWishLoop, 900); // interval antar ucapan dipercepat (sebelumnya 1800)
    }
    spawnWishLoop();
}

function showSingleWish(text) {
    const wish = document.createElement('div');
    wish.className = 'birthday-wish';
    // Tambahkan emoji bunga random di kiri dan kanan
    const flowers = ['🌸','🌼','🌺','🌻','💐','🌷','🌹'];
    wish.innerHTML = `<span>${flowers[Math.floor(Math.random()*flowers.length)]}</span> ${text} <span>${flowers[Math.floor(Math.random()*flowers.length)]}</span>`;
    // Random horizontal offset agar tidak satu barisan
    const leftPercent = 15 + Math.random() * 70; // antara 15% sampai 85% lebar layar
    const xOffset = (Math.random() - 0.5) * 40; // -20px sampai +20px
    wish.style.left = `${leftPercent}%`;
    wish.style.transform = `translateX(-50%) translateX(${xOffset}px)`;
    document.body.appendChild(wish);
    // Hapus otomatis setelah animasi selesai (6s)
    setTimeout(() => {
        wish.remove();
    }, 6000);
}

window.startLoveAnimation = function () {
    index = 0;
    // Reset jika perlu
    let blocks = document.getElementsByClassName("block"),
        block = blocks[0],
        love = document.getElementsByClassName("love")[0];
    // Bersihkan blok hasil clone sebelumnya
    while (love.children.length > 1) {
        love.removeChild(love.lastChild);
    }
    block.style.display = '';
    block.style.visibility = 'hidden';
    blocks[blocks.length - 1].children[2].style.display = '';
    // Mulai animasi
    const totalDuration = 6000; // sebelumnya 30000, sekarang 6 detik
    const steps = 23;
    const interval = totalDuration / steps;
    timer = setInterval(() => {
        Next();
    }, interval);
};

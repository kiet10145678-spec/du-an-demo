// function tinhDienTich (chieuDai, chieuRong) {
//     return chieuDai * chieuRong;
// }

// let dienTich=tinhDienTich(5, 10);
// console.log("Diện tích hình chữ nhật là: " + dienTich);

// let dienTich2=tinhDienTich(7, 3);
// console.log("Diện tích hình chữ nhật là: " + dienTich2);

// function sayhelo(){
//     console.log("Hello World");
// }

// console.log(sayhelo());

function tong(a){
    let x = 0;
    for (let i=1; i<=a; i++){
        x+=i;
    }
    return x;
}

console.log(tong(5));

// Khai báo các biến của trò chơi
let diem = 0;
let thoiGian = 30;
let dongHo;
let diChuyen;
let dangChoi = false;

// Lấy các phần tử HTML
let target = document.getElementById("target");
let arena = document.getElementById("arena");

// Mã sinh viên của người chơi
let maSinhVien = "241A010748";

// Hàm di chuyển mục tiêu ngẫu nhiên
function diChuyenMucTieu() {

    let maxLeft = arena.clientWidth - target.offsetWidth;
    let maxTop = arena.clientHeight - target.offsetHeight;

    let left = Math.random() * maxLeft;
    let top = Math.random() * maxTop;

    target.style.left = left + "px";
    target.style.top = top + "px";
}

// Hàm bắt đầu trò chơi
function batDau() {

    // Xóa đồng hồ cũ nếu có
    clearInterval(dongHo);
    clearInterval(diChuyen);

    // Lấy thời gian người chơi nhập
    let nhapThoiGian = Number(
        document.getElementById("thoigian").value
    );

    // Kiểm tra thời gian hợp lệ
    if (!Number.isInteger(nhapThoiGian) || nhapThoiGian < 1) {
        alert("Vui lòng nhập thời gian từ 1 giây trở lên!");
        return;
    }

    // Khởi tạo lại trò chơi
    diem = 0;
    thoiGian = nhapThoiGian;
    dangChoi = true;

    document.getElementById("score").innerText = diem;
    document.getElementById("time").innerText = thoiGian;
    document.getElementById("ketqua").innerText = "";

    // Hiển thị mục tiêu
    target.style.display = "block";

    // Đưa mục tiêu đến vị trí ngẫu nhiên
    diChuyenMucTieu();

    // Mục tiêu tự động di chuyển sau mỗi giây
    diChuyen = setInterval(function() {
        if (dangChoi) {
            diChuyenMucTieu();
        }
    }, 1000);

    // Đếm ngược thời gian
    dongHo = setInterval(function() {

        thoiGian--;

        document.getElementById("time").innerText = thoiGian;

        // Khi thời gian bằng 0 thì kết thúc
        if (thoiGian <= 0) {
            ketThuc();
        }

    }, 1000);
}

// Hàm tính điểm khi click vào mục tiêu
function tinhDiem() {

    if (dangChoi) {

        diem++;

        document.getElementById("score").innerText = diem;

        // Mục tiêu đổi vị trí ngay sau khi click
        diChuyenMucTieu();
    }
}

// Hàm kết thúc trò chơi
function ketThuc() {

    dangChoi = false;

    // Dừng đồng hồ và di chuyển
    clearInterval(dongHo);
    clearInterval(diChuyen);

    // Ẩn mục tiêu
    target.style.display = "none";

    // Hiển thị tổng điểm
    document.getElementById("ketqua").innerText =
        "Trò chơi kết thúc! Tổng điểm: " + diem;
}

// Hàm đổi màu nền ngẫu nhiên
function doiMau() {

    let mau = [
        "#d5e8f7",
        "#f5d6e6",
        "#d5f5e3",
        "#fcf3cf",
        "#e8daef",
        "#fadbd8"
    ];

    let ngauNhien = Math.floor(Math.random() * mau.length);

    arena.style.backgroundColor = mau[ngauNhien];
}

// Hàm hiển thị người chơi
function hienThiNguoiChoi() {

    document.getElementById("player").innerText =
        maSinhVien;
}
